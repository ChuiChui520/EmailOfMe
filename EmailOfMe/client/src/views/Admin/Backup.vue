<template>
  <div class="backup-container">
    <div class="page-header">
      <h2>{{ $t('admin.backup.title') }}</h2>
      <p>{{ $t('admin.backup.description') }}</p>
    </div>
    
    <div class="backup-content">
      <!-- 备份设置卡片 -->
      <div class="backup-settings-card">
        <div class="card-header">
          <h3>{{ $t('admin.backup.settingsTitle') }}</h3>
        </div>
        <div class="card-body">
          <div class="form-item">
            <label>{{ $t('admin.backup.autoBackup') }}</label>
            <el-switch v-model="backupSettings.enabled" @change="toggleAutoBackup" active-color="#1890ff" />
            <div class="form-tip">{{ $t('admin.backup.autoBackupTip') }}</div>
          </div>
          
          <div v-if="backupSettings.enabled" class="auto-backup-settings">
            <div class="form-item">
              <label>{{ $t('admin.backup.frequency') }}</label>
              <el-select v-model="backupSettings.frequency" style="width: 100%">
                <el-option :label="$t('admin.backup.daily')" value="daily" />
                <el-option :label="$t('admin.backup.weekly')" value="weekly" />
                <el-option :label="$t('admin.backup.monthly')" value="monthly" />
              </el-select>
            </div>
            
            <div class="form-item" v-if="backupSettings.frequency === 'daily'">
              <label>{{ $t('admin.backup.time') }}</label>
              <el-time-picker v-model="backupSettings.time" style="width: 100%" placeholder="选择时间" />
            </div>
            
            <div class="form-item" v-if="backupSettings.frequency === 'weekly'">
              <label>{{ $t('admin.backup.dayOfWeek') }}</label>
              <el-select v-model="backupSettings.dayOfWeek" style="width: 100%">
                <el-option :label="$t('admin.backup.monday')" value="monday" />
                <el-option :label="$t('admin.backup.tuesday')" value="tuesday" />
                <el-option :label="$t('admin.backup.wednesday')" value="wednesday" />
                <el-option :label="$t('admin.backup.thursday')" value="thursday" />
                <el-option :label="$t('admin.backup.friday')" value="friday" />
                <el-option :label="$t('admin.backup.saturday')" value="saturday" />
                <el-option :label="$t('admin.backup.sunday')" value="sunday" />
              </el-select>
            </div>
            
            <div class="form-item">
              <label>{{ $t('admin.backup.keepBackups') }}</label>
              <el-input-number v-model="backupSettings.retentionDays" :min="1" :max="90" :step="1" />
              <span class="unit">{{ $t('admin.backup.days') }}</span>
            </div>
            
            <div class="form-item">
              <label>{{ $t('admin.backup.includeData') }}</label>
              <el-checkbox-group v-model="backupSettings.includes">
                <el-checkbox label="emails">{{ $t('admin.backup.emails') }}</el-checkbox>
                <el-checkbox label="users">{{ $t('admin.backup.users') }}</el-checkbox>
                <el-checkbox label="domains">{{ $t('admin.backup.domains') }}</el-checkbox>
                <el-checkbox label="config">{{ $t('admin.backup.configuration') }}</el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
          
          <div class="settings-actions">
            <el-button type="primary" @click="saveBackupSettings">{{ $t('admin.backup.saveSettings') }}</el-button>
            <el-button @click="resetBackupSettings">{{ $t('admin.backup.resetSettings') }}</el-button>
          </div>
        </div>
      </div>
      
      <!-- 手动备份卡片 -->
      <div class="manual-backup-card">
        <div class="card-header">
          <h3>{{ $t('admin.backup.manualBackup') }}</h3>
        </div>
        <div class="card-body">
          <div class="form-item">
            <label>{{ $t('admin.backup.selectData') }}</label>
            <el-checkbox-group v-model="manualBackup.includes">
              <el-checkbox label="emails">{{ $t('admin.backup.emails') }}</el-checkbox>
              <el-checkbox label="users">{{ $t('admin.backup.users') }}</el-checkbox>
              <el-checkbox label="domains">{{ $t('admin.backup.domains') }}</el-checkbox>
              <el-checkbox label="config">{{ $t('admin.backup.configuration') }}</el-checkbox>
            </el-checkbox-group>
          </div>
          
          <el-button 
            type="success" 
            icon="el-icon-download" 
            @click="createManualBackup" 
            :loading="backupInProgress"
            :disabled="!manualBackup.includes.length || backupInProgress"
          >
            {{ backupInProgress ? $t('admin.backup.creatingBackup') : $t('admin.backup.createBackup') }}
          </el-button>
          
          <div v-if="backupProgress > 0 && backupProgress < 100" class="backup-progress">
            <el-progress :percentage="backupProgress" :status="backupStatus" />
            <span class="progress-text">{{ backupProgressText }}</span>
          </div>
        </div>
      </div>
      
      <!-- 备份历史卡片 -->
      <div class="backup-history-card">
        <div class="card-header">
          <h3>{{ $t('admin.backup.backupHistory') }}</h3>
        </div>
        <div class="card-body">
          <el-table :data="backupHistory" style="width: 100%" v-loading="loadingHistory">
            <el-table-column prop="filename" :label="$t('admin.backup.filename')" width="250">
              <template slot-scope="scope">
                <div class="filename-cell">
                  <i class="el-icon-document"></i>
                  <span class="filename">{{ scope.row.filename }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="size" :label="$t('admin.backup.size')">
              <template slot-scope="scope">
                {{ formatFileSize(scope.row.size) }}
              </template>
            </el-table-column>
            <el-table-column prop="createdAt" :label="$t('admin.backup.createdAt')">
              <template slot-scope="scope">
                {{ formatDate(scope.row.createdAt) }}
              </template>
            </el-table-column>
            <el-table-column prop="type" :label="$t('admin.backup.type')">
              <template slot-scope="scope">
                <el-tag :type="scope.row.type === 'auto' ? 'primary' : 'success'">
                  {{ scope.row.type === 'auto' ? $t('admin.backup.auto') : $t('admin.backup.manual') }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="status" :label="$t('admin.backup.status')">
              <template slot-scope="scope">
                <el-tag :type="getStatusType(scope.row.status)">
                  {{ getStatusText(scope.row.status) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column :label="$t('admin.backup.actions')" width="150" fixed="right">
              <template slot-scope="scope">
                <el-button 
                  type="text" 
                  icon="el-icon-download" 
                  @click="downloadBackup(scope.row)"
                  :disabled="scope.row.status !== 'completed'"
                >
                  {{ $t('admin.backup.download') }}
                </el-button>
                <el-button 
                  type="text" 
                  icon="el-icon-delete" 
                  @click="deleteBackup(scope.row.id)"
                  :disabled="deletingBackup"
                >
                  {{ $t('admin.backup.delete') }}
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          
          <div class="table-pagination">
            <el-pagination
              layout="total, sizes, prev, pager, next, jumper"
              :total="totalBackups"
              :page-sizes="[10, 20, 50, 100]"
              v-model="currentPage"
              v-model:page-size="pageSize"
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
            />
          </div>
          
          <div v-if="backupHistory.length === 0 && !loadingHistory" class="no-backups">
            <i class="el-icon-document-checked"></i>
            <p>{{ $t('admin.backup.noBackups') }}</p>
          </div>
        </div>
      </div>
      
      <!-- 还原备份卡片 -->
      <div class="restore-backup-card">
        <div class="card-header">
          <h3>{{ $t('admin.backup.restoreBackup') }}</h3>
          <div class="warning-badge">
            <el-badge is-dot type="warning" :max="99" />
            <span class="warning-text">{{ $t('admin.backup.criticalOperation') }}</span>
          </div>
        </div>
        <div class="card-body">
          <div class="warning-alert">
            <el-alert
              title="{{ $t('admin.backup.restoreWarning') }}"
              type="warning"
              description="{{ $t('admin.backup.restoreDescription') }}"
              show-icon
            />
          </div>
          
          <div class="form-item">
            <label>{{ $t('admin.backup.uploadBackup') }}</label>
            <el-upload
              class="upload-demo"
              drag
              action=""
              :auto-upload="false"
              :on-change="handleFileChange"
              :before-upload="beforeUpload"
              :limit="1"
              accept=".zip,.tar.gz,.tgz"
            >
              <i class="el-icon-upload"></i>
              <div class="el-upload__text">{{ $t('admin.backup.dropFileHere') }}</div>
              <div class="el-upload__tip" slot="tip">
                {{ $t('admin.backup.supportedFormats') }}
              </div>
            </el-upload>
          </div>
          
          <div v-if="selectedBackupFile" class="selected-file-info">
            <el-tag>{{ selectedBackupFile.name }}</el-tag>
            <el-tag>{{ formatFileSize(selectedBackupFile.size) }}</el-tag>
            <el-button type="danger" text @click="removeSelectedFile">
              <i class="el-icon-delete"></i>
            </el-button>
          </div>
          
          <div class="form-item">
            <label>{{ $t('admin.backup.restoreOptions') }}</label>
            <el-checkbox-group v-model="restoreOptions">
              <el-checkbox label="overwriteUsers" :disabled="restoreInProgress">{{ $t('admin.backup.overwriteUsers') }}</el-checkbox>
              <el-checkbox label="overwriteDomains" :disabled="restoreInProgress">{{ $t('admin.backup.overwriteDomains') }}</el-checkbox>
              <el-checkbox label="overwriteConfig" :disabled="restoreInProgress">{{ $t('admin.backup.overwriteConfig') }}</el-checkbox>
              <el-checkbox label="restoreEmails" :disabled="restoreInProgress">{{ $t('admin.backup.restoreEmails') }}</el-checkbox>
              <el-checkbox label="skipErrors" :disabled="restoreInProgress">{{ $t('admin.backup.skipErrors') }}</el-checkbox>
            </el-checkbox-group>
          </div>
          
          <el-button 
            type="danger" 
            @click="confirmRestore" 
            :disabled="!selectedBackupFile || restoreInProgress"
            :loading="restoreInProgress"
          >
            {{ restoreInProgress ? $t('admin.backup.restoring') : $t('admin.backup.restoreNow') }}
          </el-button>
          
          <div v-if="restoreProgress > 0 && restoreProgress < 100" class="restore-progress">
            <el-progress :percentage="restoreProgress" :status="restoreStatus" />
            <span class="progress-text">{{ restoreProgressText }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 确认对话框 -->
    <el-dialog
      :title="$t('admin.backup.confirmRestore')"
      :visible.sync="confirmRestoreDialogVisible"
      width="500px"
      :before-close="handleDialogClose"
    >
      <div class="confirm-content">
        <div class="warning-icon">
          <i class="el-icon-warning"></i>
        </div>
        <div class="warning-message">
          <p>{{ $t('admin.backup.restoreConfirmWarning') }}</p>
          <p class="warning-detail">{{ $t('admin.backup.restoreConfirmDetail') }}</p>
          <div class="confirm-input">
            <el-input 
              v-model="confirmText" 
              placeholder="{{ $t('admin.backup.confirmInputPlaceholder') }}"
              show-password
            />
          </div>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="confirmRestoreDialogVisible = false">{{ $t('admin.backup.cancel') }}</el-button>
        <el-button 
          type="danger" 
          @click="performRestore" 
          :disabled="confirmText !== 'RESTORE' || restoreInProgress"
        >
          {{ $t('admin.backup.confirmRestoreButton') }}
        </el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'Backup',
  data() {
    return {
      // 自动备份设置
      backupSettings: {
        enabled: false,
        frequency: 'weekly',
        time: new Date(2, 0, 0, 2, 0, 0), // 默认2:00 AM
        dayOfWeek: 'sunday',
        retentionDays: 7,
        includes: ['emails', 'users', 'domains', 'config']
      },
      
      // 手动备份选项
      manualBackup: {
        includes: ['emails', 'users', 'domains', 'config']
      },
      
      // 备份状态
      backupInProgress: false,
      backupProgress: 0,
      backupProgressText: '',
      backupStatus: 'success',
      
      // 备份历史
      backupHistory: [
        {
          id: '1',
          filename: 'emailofme-backup-2023-06-15-020000.tar.gz',
          size: 256000000,
          createdAt: '2023-06-15T02:00:00Z',
          type: 'auto',
          status: 'completed'
        },
        {
          id: '2',
          filename: 'emailofme-backup-2023-06-14-153000.tar.gz',
          size: 245000000,
          createdAt: '2023-06-14T15:30:00Z',
          type: 'manual',
          status: 'completed'
        },
        {
          id: '3',
          filename: 'emailofme-backup-2023-06-08-020000.tar.gz',
          size: 232000000,
          createdAt: '2023-06-08T02:00:00Z',
          type: 'auto',
          status: 'completed'
        }
      ],
      
      // 分页设置
      totalBackups: 3,
      currentPage: 1,
      pageSize: 10,
      loadingHistory: false,
      
      // 还原备份选项
      selectedBackupFile: null,
      restoreOptions: ['overwriteUsers', 'overwriteDomains', 'overwriteConfig', 'restoreEmails'],
      restoreInProgress: false,
      restoreProgress: 0,
      restoreProgressText: '',
      restoreStatus: 'success',
      deletingBackup: false,
      
      // 确认对话框
      confirmRestoreDialogVisible: false,
      confirmText: ''
    };
  },
  
  methods: {
    // 自动备份设置方法
    toggleAutoBackup() {
      if (this.backupSettings.enabled) {
        this.$message.info(this.$t('admin.backup.autoBackupEnabled'));
      } else {
        this.$message.info(this.$t('admin.backup.autoBackupDisabled'));
      }
    },
    
    saveBackupSettings() {
      if (this.backupSettings.enabled) {
        if (!this.backupSettings.includes.length) {
          this.$message.error(this.$t('admin.backup.pleaseSelectDataToBackup'));
          return;
        }
        
        if (this.backupSettings.retentionDays < 1) {
          this.$message.error(this.$t('admin.backup.retentionDaysError'));
          return;
        }
      }
      
      // 模拟API调用
      setTimeout(() => {
        this.$message.success(this.$t('admin.backup.settingsSavedSuccessfully'));
      }, 500);
    },
    
    resetBackupSettings() {
      this.backupSettings = {
        enabled: false,
        frequency: 'weekly',
        time: new Date(2, 0, 0, 2, 0, 0),
        dayOfWeek: 'sunday',
        retentionDays: 7,
        includes: ['emails', 'users', 'domains', 'config']
      };
    },
    
    // 手动备份方法
    createManualBackup() {
      if (!this.manualBackup.includes.length) {
        this.$message.error(this.$t('admin.backup.pleaseSelectDataToBackup'));
        return;
      }
      
      this.backupInProgress = true;
      this.backupProgress = 0;
      this.backupProgressText = this.$t('admin.backup.startingBackup');
      
      // 模拟备份进度
      const interval = setInterval(() => {
        this.backupProgress += Math.floor(Math.random() * 10) + 5;
        
        if (this.backupProgress < 30) {
          this.backupProgressText = this.$t('admin.backup.preparingData');
        } else if (this.backupProgress < 70) {
          this.backupProgressText = this.$t('admin.backup.creatingArchive');
        } else if (this.backupProgress < 90) {
          this.backupProgressText = this.$t('admin.backup.storingBackup');
        } else {
          this.backupProgressText = this.$t('admin.backup.completing');
        }
        
        if (this.backupProgress >= 100) {
          this.backupProgress = 100;
          clearInterval(interval);
          setTimeout(() => {
            this.backupInProgress = false;
            this.$message.success(this.$t('admin.backup.backupCreatedSuccessfully'));
            // 添加到历史记录
            this.addBackupToHistory();
          }, 500);
        }
      }, 500);
    },
    
    // 备份历史方法
    formatFileSize(bytes) {
      if (bytes === 0) return '0 B';
      const k = 1024;
      const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    },
    
    formatDate(timestamp) {
      const date = new Date(timestamp);
      return date.toLocaleString();
    },
    
    getStatusType(status) {
      switch (status) {
        case 'completed':
          return 'success';
        case 'failed':
          return 'danger';
        case 'in_progress':
          return 'warning';
        default:
          return 'info';
      }
    },
    
    getStatusText(status) {
      switch (status) {
        case 'completed':
          return this.$t('admin.backup.completed');
        case 'failed':
          return this.$t('admin.backup.failed');
        case 'in_progress':
          return this.$t('admin.backup.inProgress');
        default:
          return status;
      }
    },
    
    downloadBackup(backup) {
      // 模拟下载
      this.$message.success(`${this.$t('admin.backup.downloading')}: ${backup.filename}`);
    },
    
    deleteBackup(backupId) {
      this.$confirm(this.$t('admin.backup.confirmDelete'), this.$t('admin.backup.confirm'), {
        confirmButtonText: this.$t('admin.backup.delete'),
        cancelButtonText: this.$t('admin.backup.cancel'),
        type: 'warning'
      }).then(() => {
        this.deletingBackup = true;
        // 模拟删除操作
        setTimeout(() => {
          this.backupHistory = this.backupHistory.filter(backup => backup.id !== backupId);
          this.totalBackups--;
          this.deletingBackup = false;
          this.$message.success(this.$t('admin.backup.backupDeleted'));
        }, 500);
      }).catch(() => {
        // 用户取消删除
      });
    },
    
    addBackupToHistory() {
      const now = new Date();
      const filename = `emailofme-backup-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}.tar.gz`;
      
      const newBackup = {
        id: Date.now().toString(),
        filename,
        size: Math.floor(Math.random() * 100000000) + 200000000, // 200MB-300MB
        createdAt: now.toISOString(),
        type: 'manual',
        status: 'completed'
      };
      
      this.backupHistory.unshift(newBackup);
      this.totalBackups++;
    },
    
    // 分页方法
    handleSizeChange(size) {
      this.pageSize = size;
      this.loadBackupHistory();
    },
    
    handleCurrentChange(current) {
      this.currentPage = current;
      this.loadBackupHistory();
    },
    
    loadBackupHistory() {
      this.loadingHistory = true;
      // 模拟加载
      setTimeout(() => {
        this.loadingHistory = false;
      }, 500);
    },
    
    // 还原备份方法
    handleFileChange(file, fileList) {
      this.selectedBackupFile = file.raw;
    },
    
    beforeUpload(file) {
      const isZip = file.type === 'application/zip' || file.name.endsWith('.zip');
      const isTarGz = file.name.endsWith('.tar.gz') || file.name.endsWith('.tgz');
      const isLt200M = file.size / 1024 / 1024 < 200;
      
      if (!isZip && !isTarGz) {
        this.$message.error(this.$t('admin.backup.fileFormatError'));
      }
      if (!isLt200M) {
        this.$message.error(this.$t('admin.backup.fileSizeError'));
      }
      
      return isZip || isTarGz;
    },
    
    removeSelectedFile() {
      this.selectedBackupFile = null;
    },
    
    confirmRestore() {
      if (!this.selectedBackupFile) {
        this.$message.error(this.$t('admin.backup.pleaseSelectBackupFile'));
        return;
      }
      
      if (!this.restoreOptions.length) {
        this.$message.error(this.$t('admin.backup.pleaseSelectRestoreOptions'));
        return;
      }
      
      this.confirmRestoreDialogVisible = true;
    },
    
    handleDialogClose() {
      this.confirmRestoreDialogVisible = false;
      this.confirmText = '';
    },
    
    performRestore() {
      if (this.confirmText !== 'RESTORE') {
        this.$message.error(this.$t('admin.backup.confirmTextError'));
        return;
      }
      
      this.confirmRestoreDialogVisible = false;
      this.confirmText = '';
      this.restoreInProgress = true;
      this.restoreProgress = 0;
      this.restoreProgressText = this.$t('admin.backup.startingRestore');
      
      // 模拟还原进度
      const interval = setInterval(() => {
        this.restoreProgress += Math.floor(Math.random() * 8) + 3;
        
        if (this.restoreProgress < 25) {
          this.restoreProgressText = this.$t('admin.backup.extractingArchive');
        } else if (this.restoreProgress < 50) {
          this.restoreProgressText = this.$t('admin.backup.restoringData');
        } else if (this.restoreProgress < 75) {
          this.restoreProgressText = this.$t('admin.backup.importingSettings');
        } else if (this.restoreProgress < 90) {
          this.restoreProgressText = this.$t('admin.backup.rebuildingIndexes');
        } else {
          this.restoreProgressText = this.$t('admin.backup.completing');
        }
        
        if (this.restoreProgress >= 100) {
          this.restoreProgress = 100;
          clearInterval(interval);
          setTimeout(() => {
            this.restoreInProgress = false;
            this.$message.success(this.$t('admin.backup.restoreCompletedSuccessfully'));
            // 可以选择重新加载页面或刷新数据
            this.$confirm(this.$t('admin.backup.reloadConfirmation'), this.$t('admin.backup.reloadPage'), {
              confirmButtonText: this.$t('admin.backup.reload'),
              cancelButtonText: this.$t('admin.backup.later'),
              type: 'info'
            }).then(() => {
              location.reload();
            }).catch(() => {
              // 用户选择稍后刷新
            });
          }, 1000);
        }
      }, 800);
    }
  },
  
  created() {
    // 加载备份历史
    this.loadBackupHistory();
  }
};
</script>

<style scoped>
.backup-container {
  max-width: 1200px;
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

.backup-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.backup-content > div {
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.backup-settings-card,
.manual-backup-card {
  grid-column: span 1;
}

.backup-history-card,
.restore-backup-card {
  grid-column: span 2;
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

.warning-badge {
  display: flex;
  align-items: center;
  gap: 5px;
}

.warning-text {
  color: #e6a23c;
  font-size: 12px;
}

.card-body {
  padding: 20px;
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

.form-tip {
  margin-top: 5px;
  color: #909399;
  font-size: 12px;
}

.settings-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.auto-backup-settings {
  margin-top: 20px;
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 4px;
}

.unit {
  margin-left: 8px;
  color: #909399;
}

.backup-progress,
.restore-progress {
  margin-top: 15px;
}

.progress-text {
  display: block;
  text-align: center;
  margin-top: 5px;
  color: #606266;
  font-size: 12px;
}

.filename-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filename-cell i {
  color: #409eff;
}

.filename {
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.table-pagination {
  margin-top: 20px;
  text-align: right;
}

.no-backups {
  text-align: center;
  padding: 60px 20px;
  color: #909399;
}

.no-backups i {
  font-size: 64px;
  margin-bottom: 15px;
  opacity: 0.5;
}

.warning-alert {
  margin-bottom: 20px;
}

.selected-file-info {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
  flex-wrap: wrap;
}

.confirm-content {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 20px;
}

.warning-icon {
  font-size: 48px;
  color: #e6a23c;
  margin-top: 5px;
}

.warning-message p {
  margin: 0 0 10px 0;
  color: #606266;
}

.warning-detail {
  color: #909399;
  font-size: 13px;
}

.confirm-input {
  margin-top: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .backup-content {
    grid-template-columns: 1fr;
  }
  
  .backup-history-card,
  .restore-backup-card {
    grid-column: span 1;
  }
  
  .confirm-content {
    flex-direction: column;
    text-align: center;
  }
  
  .warning-icon {
    align-self: center;
  }
}
</style>