<template>
  <div class="monitoring-container">
    <div class="page-header">
      <h2>{{ $t('admin.monitoring.title') }}</h2>
      <p>{{ $t('admin.monitoring.description') }}</p>
    </div>
    
    <div class="monitoring-content">
      <!-- 服务器状态卡片 -->
      <div class="status-cards">
        <div class="status-card">
          <div class="card-icon status-online">
            <i class="el-icon-server"></i>
          </div>
          <div class="card-content">
            <div class="card-title">{{ $t('admin.monitoring.serverStatus') }}</div>
            <div class="card-value">
              <el-tag type="success">{{ $t('admin.monitoring.online') }}</el-tag>
            </div>
            <div class="card-meta">
              {{ $t('admin.monitoring.uptime', { days: serverStats.uptimeDays }) }}
            </div>
          </div>
        </div>
        <div class="status-card">
          <div class="card-icon status-cpu">
            <i class="el-icon-cpu"></i>
          </div>
          <div class="card-content">
            <div class="card-title">{{ $t('admin.monitoring.cpuUsage') }}</div>
            <div class="card-value">{{ serverStats.cpuUsage }}%</div>
            <div class="card-progress">
              <el-progress 
                :percentage="serverStats.cpuUsage" 
                :stroke-width="4" 
                :status="getUsageStatus(serverStats.cpuUsage)"
              />
            </div>
          </div>
        <div class="status-card">
          <div class="card-icon status-memory">
            <i class="el-icon-s-data"></i>
          </div>
          <div class="card-content">
            <div class="card-title">{{ $t('admin.monitoring.memoryUsage') }}</div>
            <div class="card-value">{{ formatMemoryUsage(serverStats.memoryUsed, serverStats.memoryTotal) }}</div>
            <div class="card-progress">
              <el-progress 
                :percentage="serverStats.memoryUsage" 
                :stroke-width="4" 
                :status="getUsageStatus(serverStats.memoryUsage)"
              />
            </div>
          </div>
        </div class="status-card">
          <div class="card-icon status-disk">
            <i class="el-icon-folder"></i>
          </div>
          <div class="card-content">
            <div class="card-title">{{ $t('admin.monitoring.diskUsage') }}</div>
            <div class="card-value">{{ formatDiskUsage(serverStats.diskUsed, serverStats.diskTotal) }}</div>
            <div class="card-progress">
              <el-progress 
                :percentage="serverStats.diskUsage" 
                :stroke-width="4" 
                :status="getUsageStatus(serverStats.diskUsage)"
              />
            </div>
          </div>
        </div class="status-card">
          <div class="card-icon status-network">
            <i class="el-icon-connection"></i>
          </div>
          <div class="card-content">
            <div class="card-title">{{ $t('admin.monitoring.network') }}</div>
            <div class="card-value">{{ formatNetworkSpeed(serverStats.networkIn) }}/{{ formatNetworkSpeed(serverStats.networkOut) }}</div>
            <div class="card-meta">
              {{ $t('admin.monitoring.inOut') }}
            </div>
          </div>
        </div class="status-card">
          <div class="card-icon status-mail">
            <i class="el-icon-message"></i>
          </div>
          <div class="card-content">
            <div class="card-title">{{ $t('admin.monitoring.activeProcesses') }}</div>
            <div class="card-value">{{ serverStats.activeProcesses }}</div>
            <div class="card-meta">
              {{ $t('admin.monitoring.servicesRunning') }}
            </div>
          </div>
        </div>
      </div>
      <!-- 服务状态表格 -->
      <div class="services-card">
        <div class="card-header">
          <h3>{{ $t('admin.monitoring.serviceStatus') }}</h3>
          <el-button type="primary" icon="el-icon-refresh" @click="refreshServiceStatus" :loading="refreshingServiceStatus">
            {{ $t('admin.monitoring.refresh') }}</el-button>
        </div>
        <div class="card-body">
          <el-table :data="services" style="width: 100%" v-loading="loadingServices">
            <el-table-column prop="name" :label="$t('admin.monitoring.serviceName')" width="150">
              <template slot-scope="scope">
                <div class="service-name">
                  <i :class="['service-icon', scope.row.icon]"></i>
                  <span>{{ scope.row.displayName }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="status" :label="$t('admin.monitoring.status')" width="120">
              <template slot-scope="scope">
                <el-tag 
                  :type="scope.row.status === 'running' ? 'success' : 'danger'"
                  :closable="false"
                >
                  {{ scope.row.status === 'running' ? $t('admin.monitoring.running') : $t('admin.monitoring.stopped') }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="cpu" :label="$t('admin.monitoring.cpu')" width="100">
              <template slot-scope="scope">
                {{ scope.row.cpu }}%
              </template>
            </el-table-column>
            <el-table-column prop="memory" :label="$t('admin.monitoring.memory')" width="120">
              <template slot-scope="scope">
                {{ formatMemory(scope.row.memory) }}
              </template>
            </el-table-column>
            <el-table-column prop="uptime" :label="$t('admin.monitoring.uptime')" width="150">
              <template slot-scope="scope">
                {{ scope.row.uptime || '-' }}
              </template>
            </el-table-column>
            <el-table-column :label="$t('admin.monitoring.actions')" width="150" fixed="right">
              <template slot-scope="scope">
                <el-button 
                  type="primary" 
                  size="mini" 
                  @click="startService(scope.row.name)"
                  :disabled="scope.row.status === 'running' || performingAction"
                >
                  {{ $t('admin.monitoring.start') }}
                </el-button>
                <el-button 
                  type="danger" 
                  size="mini" 
                  @click="stopService(scope.row.name)"
                  :disabled="scope.row.status === 'stopped' || performingAction"
                >
                  {{ $t('admin.monitoring.stop') }}
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
      <!-- 资源使用图表和告警设置 -->
      <div class="charts-section">
        <div class="resource-charts">
          <div class="chart-card">
            <div class="card-header">
              <h3>{{ $t('admin.monitoring.cpuHistory') }}</h3>
              <el-select v-model="chartTimeRange" placeholder="选择时间范围" size="small">
                <el-option label="1小时" value="1h">1小时</el-option>
                <el-option label="6小时" value="6h">6小时</el-option>
                <el-option label="24小时" value="24h">24小时</el-option>
                <el-option label="7天" value="7d">7天</el-option>
              </el-select>
            </div>
            <div class="card-body">
              <div class="chart-container">
                <img src="https://via.placeholder.com/600x300?text=CPU+Usage+Chart" alt="CPU Usage Chart" />
              </div>
            </div>
          </div class="chart-card">
            <div class="card-header">
              <h3>{{ $t('admin.monitoring.memoryHistory') }}</h3>
            </div>
            <div class="card-body">
              <div class="chart-container">
                <img src="https://via.placeholder.com/600x300?text=Memory+Usage+Chart" alt="Memory Usage Chart" />
              </div>
            </div>
          </div class="chart-card">
            <div class="card-header">
              <h3>{{ $t('admin.monitoring.diskHistory') }}</h3>
            </div>
            <div class="card-body">
              <div class="chart-container">
                <img src="https://via.placeholder.com/600x300?text=Disk+Usage+Chart" alt="Disk Usage Chart" />
              </div>
            </div>
          </div class="alert-settings-card">
            <div class="card-header">
              <h3>{{ $t('admin.monitoring.alertSettings') }}</h3>
            </div>
            <div class="card-body">
              <div class="form-item">
                <label>{{ $t('admin.monitoring.enableAlerts') }}</label>
                <el-switch v-model="alertSettings.enabled" active-color="#1890ff" />
              </div>
              <div v-if="alertSettings.enabled" class="alert-thresholds">
                <div class="form-item">
                  <label>{{ $t('admin.monitoring.cpuAlertThreshold') }}</label>
                  <el-slider v-model="alertSettings.cpuThreshold" :min="50" :max="95" :step="5" show-input />
                </div>
                <div class="form-item">
                  <label>{{ $t('admin.monitoring.memoryAlertThreshold') }}</label>
                  <el-slider v-model="alertSettings.memoryThreshold" :min="50" :max="95" :step="5" show-input />
                </div>
                <div class="form-item">
                  <label>{{ $t('admin.monitoring.diskAlertThreshold') }}</label>
                  <el-slider v-model="alertSettings.diskThreshold" :min="50" :max="95" :step="5" show-input />
                </div>
                <div class="form-item">
                  <label>{{ $t('admin.monitoring.alertEmail') }}</label>
                  <el-input v-model="alertSettings.email" placeholder="输入告警接收邮箱" />
                </div>
                <div class="form-item">
                  <label>{{ $t('admin.monitoring.alertTypes') }}</label>
                  <el-checkbox-group v-model="alertSettings.alertTypes">
                    <el-checkbox label="high_cpu">{{ $t('admin.monitoring.highCpu') }}</el-checkbox>
                    <el-checkbox label="high_memory">{{ $t('admin.monitoring.highMemory') }}</el-checkbox>
                    <el-checkbox label="high_disk">{{ $t('admin.monitoring.highDisk') }}</el-checkbox>
                    <el-checkbox label="service_down">{{ $t('admin.monitoring.serviceDown') }}</el-checkbox>
                    <el-checkbox label="backup_failed">{{ $t('admin.monitoring.backupFailed') }}</el-checkbox>
                  </el-checkbox-group>
                </div>
                <div class="form-item">
                  <label>{{ $t('admin.monitoring.alertInterval') }}</label>
                  <el-select v-model="alertSettings.interval" placeholder="选择告警间隔">
                    <el-option label="5分钟" value="5m">5分钟</el-option>
                    <el-option label="15分钟" value="15m">15分钟</el-option>
                    <el-option label="30分钟" value="30m">30分钟</el-option>
                    <el-option label="1小时" value="1h">1小时</el-option>
                  </el-select>
                </div>
              </div>
              <div class="settings-actions">
                <el-button type="primary" @click="saveAlertSettings">{{ $t('admin.monitoring.saveSettings') }}</el-button>
                <el-button @click="resetAlertSettings">{{ $t('admin.monitoring.resetSettings') }}</el-button>
              </div>
            </div>
          </div>
        </div>
      <div class="alerts-history-card">
        <div class="card-header">
          <h3>{{ $t('admin.monitoring.alertHistory') }}</h3>
        </div>
        <div class="card-body">
          <el-table :data="alertsHistory" style="width: 100%" v-loading="loadingAlerts">
            <el-table-column prop="timestamp" :label="$t('admin.monitoring.timestamp')" width="180">
              <template slot-scope="scope">
                {{ formatDateTime(scope.row.timestamp) }}
              </template>
            </el-table-column>
            <el-table-column prop="level" :label="$t('admin.monitoring.level')" width="100">
              <template slot-scope="scope">
                <el-tag :type="getAlertLevelType(scope.row.level)">
                  {{ getAlertLevelText(scope.row.level) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="type" :label="$t('admin.monitoring.type')" width="150">
              <template slot-scope="scope">
                {{ getAlertTypeText(scope.row.type) }}
              </template>
            </el-table-column>
            <el-table-column prop="message" :label="$t('admin.monitoring.message')">
              <template slot-scope="scope">
                {{ scope.row.message }}
              </template>
            </el-table-column>
            <el-table-column prop="status" :label="$t('admin.monitoring.status')" width="100">
              <template slot-scope="scope">
                <el-tag :type="scope.row.status === 'resolved' ? 'success' : 'warning'"
                  :closable="false"
                >
                  {{ scope.row.status === 'resolved' ? $t('admin.monitoring.resolved') : $t('admin.monitoring.unresolved') }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column :label="$t('admin.monitoring.actions')" width="120" fixed="right">
              <template slot-scope="scope">
                <el-button 
                  type="text" 
                  @click="markAsResolved(scope.row.id)"
                  :disabled="scope.row.status === 'resolved'"
                >
                  {{ $t('admin.monitoring.resolve') }}
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          <div class="table-pagination">
            <el-pagination
              layout="total, sizes, prev, pager, next, jumper"
              :total="totalAlerts"
              :page-sizes="[10, 20, 50, 100]"
              v-model="alertPage"
              v-model:page-size="alertPageSize"
              @size-change="handleAlertSizeChange"
              @current-change="handleAlertCurrentChange"
            />
          </div>
          <div v-if="alertsHistory.length === 0 && !loadingAlerts" class="no-alerts">
            <i class="el-icon-bell"></i>
            <p>{{ $t('admin.monitoring.noAlerts') }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Monitoring',
  data() {
    return {
      // 服务器统计信息
      serverStats: {
        uptimeDays: 30,
        cpuUsage: 25,
        memoryUsed: 1.2,
        memoryTotal: 4,
        memoryUsage: 30,
        diskUsed: 25,
        diskTotal: 100,
        diskUsage: 25,
        networkIn: 2.5,
        networkOut: 1.8,
        activeProcesses: 7
      },
      
      // 服务列表
      services: [
        {
          name: 'postfix',
          displayName: 'Postfix',
          icon: 'el-icon-send',
          status: 'running',
          cpu: 1.2,
          memory: 256,
          uptime: '30d 02:15:30'
        },
        {
          name: 'dovecot',
          displayName: 'Dovecot',
          icon: 'el-icon-inbox',
          status: 'running',
          cpu: 2.5,
          memory: 320,
          uptime: '30d 02:15:30'
        },
        {
          name: 'spamassassin',
          displayName: 'SpamAssassin',
          icon: 'el-icon-shield',
          status: 'running',
          cpu: 0.8,
          memory: 128,
          uptime: '30d 02:15:30'
        },
        {
          name: 'clamd',
          displayName: 'ClamAV',
          icon: 'el-icon-warning',
          status: 'running',
          cpu: 1.5,
          memory: 512,
          uptime: '30d 02:15:30'
        },
        {
          name: 'nginx',
          displayName: 'Nginx',
          icon: 'el-icon-s-operation',
          status: 'running',
          cpu: 0.5,
          memory: 64,
          uptime: '30d 02:15:30'
        },
        {
          name: 'fail2ban',
          displayName: 'Fail2ban',
          icon: 'el-icon-lock',
          status: 'running',
          cpu: 0.2,
          memory: 32,
          uptime: '30d 02:15:30'
        }
      ],
      
      // 加载状态
      loadingServices: false,
      refreshingServiceStatus: false,
      performingAction: false,
      
      // 图表设置
      chartTimeRange: '24h',
      
      // 告警设置
      alertSettings: {
        enabled: true,
        cpuThreshold: 80,
        memoryThreshold: 85,
        diskThreshold: 90,
        email: 'admin@example.com',
        alertTypes: ['high_cpu', 'high_memory', 'high_disk', 'service_down', 'backup_failed'],
        interval: '15m'
      },
      
      // 告警历史
      alertsHistory: [
        {
          id: '1',
          timestamp: '2023-06-14T14:30:00Z',
          level: 'warning',
          type: 'high_cpu',
          message: 'CPU使用率超过阈值 (82%)',
          status: 'resolved'
        },
        {
          id: '2',
          timestamp: '2023-06-12T09:15:00Z',
          level: 'critical',
          type: 'service_down',
          message: 'Postfix服务意外停止',
          status: 'resolved'
        },
        {
          id: '3',
          timestamp: '2023-06-10T23:45:00Z',
          level: 'warning',
          type: 'high_disk',
          message: '磁盘使用率超过阈值 (88%)',
          status: 'unresolved'
        },
        {
          id: '4',
          timestamp: '2023-06-05T16:20:00Z',
          level: 'error',
          type: 'backup_failed',
          message: '自动备份失败: 权限不足',
          status: 'resolved'
        }
      ],
      
      // 告警历史分页
      totalAlerts: 4,
      alertPage: 1,
      alertPageSize: 10,
      loadingAlerts: false
    };
  },
  
  methods: {
    // 格式化方法
    formatMemoryUsage(used, total) {
      return `${used}GB / ${total}GB`;
    },
    
    formatDiskUsage(used, total) {
      return `${used}GB / ${total}GB`;
    },
    
    formatNetworkSpeed(speed) {
      return `${speed} MB/s`;
    },
    
    formatMemory(bytes) {
      const mb = bytes / 1024 / 1024;
      return `${mb.toFixed(2)} MB`;
    },
    
    formatDateTime(timestamp) {
      const date = new Date(timestamp);
      return date.toLocaleString();
    },
    
    // 状态判断方法
    getUsageStatus(percentage) {
      if (percentage >= 90) {
        return 'exception';
      } else if (percentage >= 75) {
        return 'warning';
      }
      return 'success';
    },
    
    // 服务管理方法
    refreshServiceStatus() {
      this.refreshingServiceStatus = true;
      // 模拟刷新
      setTimeout(() => {
        this.refreshingServiceStatus = false;
        this.$message.success(this.$t('admin.monitoring.servicesRefreshed'));
      }, 1000);
    },
    
    startService(serviceName) {
      this.$confirm(this.$t('admin.monitoring.confirmStartService', { service: serviceName }), this.$t('admin.monitoring.confirm'), {
        confirmButtonText: this.$t('admin.monitoring.start'),
        cancelButtonText: this.$t('admin.monitoring.cancel'),
        type: 'warning'
      }).then(() => {
        this.performingAction = true;
        // 模拟服务启动
        setTimeout(() => {
          const service = this.services.find(s => s.name === serviceName);
          if (service) {
            service.status = 'running';
            service.uptime = '00:00:01';
          }
          this.performingAction = false;
          this.$message.success(this.$t('admin.monitoring.serviceStarted', { service: serviceName }));
        }, 1500);
      }).catch(() => {
        // 用户取消
      });
    },
    
    stopService(serviceName) {
      this.$confirm(this.$t('admin.monitoring.confirmStopService', { service: serviceName }), this.$t('admin.monitoring.confirm'), {
        confirmButtonText: this.$t('admin.monitoring.stop'),
        cancelButtonText: this.$t('admin.monitoring.cancel'),
        type: 'warning'
      }).then(() => {
        this.performingAction = true;
        // 模拟服务停止
        setTimeout(() => {
          const service = this.services.find(s => s.name === serviceName);
          if (service) {
            service.status = 'stopped';
            service.uptime = null;
          }
          this.performingAction = false;
          this.$message.success(this.$t('admin.monitoring.serviceStopped', { service: serviceName }));
        }, 1500);
      }).catch(() => {
        // 用户取消
      });
    },
    
    // 告警设置方法
    saveAlertSettings() {
      if (this.alertSettings.enabled) {
        if (!this.alertSettings.email) {
          this.$message.error(this.$t('admin.monitoring.alertEmailRequired'));
          return;
        }
        
        if (!this.alertSettings.alertTypes.length) {
          this.$message.error(this.$t('admin.monitoring.pleaseSelectAlertTypes'));
          return;
        }
      }
      
      // 模拟保存
      setTimeout(() => {
        this.$message.success(this.$t('admin.monitoring.settingsSavedSuccessfully'));
      }, 500);
    },
    
    resetAlertSettings() {
      this.alertSettings = {
        enabled: true,
        cpuThreshold: 80,
        memoryThreshold: 85,
        diskThreshold: 90,
        email: 'admin@example.com',
        alertTypes: ['high_cpu', 'high_memory', 'high_disk', 'service_down', 'backup_failed'],
        interval: '15m'
      };
    },
    
    // 告警历史方法
    getAlertLevelType(level) {
      switch (level) {
        case 'critical':
          return 'danger';
        case 'error':
          return 'warning';
        case 'warning':
          return 'info';
        default:
          return 'info';
      }
    },
    
    getAlertLevelText(level) {
      switch (level) {
        case 'critical':
          return this.$t('admin.monitoring.critical');
        case 'error':
          return this.$t('admin.monitoring.error');
        case 'warning':
          return this.$t('admin.monitoring.warning');
        default:
          return level;
      }
    },
    
    getAlertTypeText(type) {
      const typeMap = {
        'high_cpu': this.$t('admin.monitoring.highCpu'),
        'high_memory': this.$t('admin.monitoring.highMemory'),
        'high_disk': this.$t('admin.monitoring.highDisk'),
        'service_down': this.$t('admin.monitoring.serviceDown'),
        'backup_failed': this.$t('admin.monitoring.backupFailed')
      };
      return typeMap[type] || type;
    },
    
    markAsResolved(alertId) {
      const alert = this.alertsHistory.find(a => a.id === alertId);
      if (alert) {
        alert.status = 'resolved';
        this.$message.success(this.$t('admin.monitoring.alertMarkedResolved'));
      }
    },
    
    handleAlertSizeChange(size) {
      this.alertPageSize = size;
      this.loadAlertsHistory();
    },
    
    handleAlertCurrentChange(current) {
      this.alertPage = current;
      this.loadAlertsHistory();
    },
    
    loadAlertsHistory() {
      this.loadingAlerts = true;
      // 模拟加载
      setTimeout(() => {
        this.loadingAlerts = false;
      }, 500);
    }
  },
  
  created() {
    // 加载告警历史
    this.loadAlertsHistory();
    // 模拟定期刷新服务器状态
    this.statusRefreshInterval = setInterval(() => {
      // 模拟随机变化的CPU使用率
      this.serverStats.cpuUsage = Math.max(10, Math.min(90, this.serverStats.cpuUsage + (Math.random() * 10 - 5)));
      // 模拟随机变化的内存使用率
      this.serverStats.memoryUsage = Math.max(15, Math.min(85, this.serverStats.memoryUsage + (Math.random() * 8 - 4)));
    }, 5000);
  },
  
  beforeDestroy() {
    // 清除定时器
    if (this.statusRefreshInterval) {
      clearInterval(this.statusRefreshInterval);
    }
  }
};
</script>

<style scoped>
.monitoring-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.page-header {
  margin-bottom: 30px;
}

.page-header h2 {
  margin: 0 0 10px 0;
  color: #303133;
  font-size: 24px;
}

.page-header p {
  margin: 0;
  color: #606266;
  font-size: 14px;
}

/* 状态卡片 */
.status-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.status-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.card-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #fff;
}

.card-icon.status-online {
  background-color: #67c23a;
}

.card-icon.status-cpu {
  background-color: #409eff;
}

.card-icon.status-memory {
  background-color: #e6a23c;
}

.card-icon.status-disk {
  background-color: #f56c6c;
}

.card-icon.status-network {
  background-color: #909399;
}

.card-icon.status-mail {
  background-color: #66b1ff;
}

.card-content {
  flex: 1;
}

.card-title {
  color: #606266;
  font-size: 14px;
  margin-bottom: 5px;
}

.card-value {
  color: #303133;
  font-size: 24px;
  font-weight: 500;
  margin-bottom: 5px;
}

.card-progress {
  width: 100%;
}

.card-meta {
  color: #909399;
  font-size: 12px;
}

/* 服务卡片 */
.services-card {
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  overflow: hidden;
}

.card-header {
  background-color: #f5f7fa;
  padding: 15px 20px;
  border-bottom: 1px solid #ebeef5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  color: #303133;
  font-size: 16px;
}

.card-body {
  padding: 20px;
}

.service-name {
  display: flex;
  align-items: center;
  gap: 8px;
}

.service-icon {
  color: #409eff;
  font-size: 18px;
}

/* 图表区域 */
.charts-section {
  margin-bottom: 30px;
}

.resource-charts {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.chart-card {
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.chart-container {
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chart-container img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.alert-settings-card {
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.form-item {
  margin-bottom: 20px;
}

.form-item label {
  display: block;
  margin-bottom: 8px;
  color: #606266;
  font-size: 14px;
  font-weight: 500;
}

.alert-thresholds {
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 4px;
}

.settings-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

/* 告警历史 */
.alerts-history-card {
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.table-pagination {
  margin-top: 20px;
  text-align: right;
}

.no-alerts {
  text-align: center;
  padding: 60px 20px;
  color: #909399;
}

.no-alerts i {
  font-size: 64px;
  margin-bottom: 15px;
  opacity: 0.5;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .resource-charts {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .status-cards {
    grid-template-columns: 1fr;
  }
  
  .resource-charts {
    grid-template-columns: 1fr;
  }
  
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>