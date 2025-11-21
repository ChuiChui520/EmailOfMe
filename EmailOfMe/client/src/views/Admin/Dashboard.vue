<template>
  <div class="admin-dashboard">
    <div class="container">
      <div class="dashboard-header">
        <h1 class="page-title">{{ $t('adminDashboard.title') }}</h1>
        <p class="page-subtitle">{{ $t('adminDashboard.welcome', { username: currentUser?.username || '管理员' }) }}</p>
      </div>

      <div class="status-cards">
        <div class="status-card">
          <div class="card-icon server-status-icon"
            :class="{ 'status-online': serverStatus === 'online', 'status-offline': serverStatus === 'offline' }"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
              <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
              <line x1="6" y1="6" x2="6" y2="6"></line>
              <line x1="6" y1="18" x2="6" y2="18"></line>
            </svg>
          </div>
          <div class="card-content">
            <div class="card-title">{{ $t('adminDashboard.serverStatus') }}</div>
            <div class="card-value"
              :class="{ 'status-online': serverStatus === 'online', 'status-offline': serverStatus === 'offline' }"
            >
              {{ serverStatus === 'online' ? $t('adminDashboard.online') : $t('adminDashboard.offline') }}
            </div>
            <div class="card-description">
              {{ $t('adminDashboard.lastChecked', { time: lastCheckedTime }) }}
            </div>
          </div>
        </div>

        <div class="status-card">
          <div class="card-icon storage-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
            </svg>
          </div>
          <div class="card-content">
            <div class="card-title">{{ $t('adminDashboard.storageUsage') }}</div>
            <div class="card-value">{{ storageUsed }}/{{ storageTotal }} GB</div>
            <div class="card-description">
              <el-progress
                :percentage="storagePercentage"
                :show-text="false"
                :color="storageProgressColor"
                :stroke-width="6"
              ></el-progress>
            <div class="usage-text">{{ storagePercentage }}% {{ $t('adminDashboard.used') }}</div>
            </div>
          </div>
        </div>

        <div class="status-card">
          <div class="card-icon cpu-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
              <rect x="9" y="9" width="6" height="6"></rect>
              <line x1="9" y1="2" x2="9" y2="4"></line>
              <line x1="15" y1="2" x2="15" y2="4"></line>
              <line x1="9" y1="20" x2="9" y2="22"></line>
              <line x1="15" y1="20" x2="15" y2="22"></line>
              <line x1="20" y1="9" x2="22" y2="9"></line>
              <line x1="20" y1="14" x2="22" y2="14"></line>
              <line x1="2" y1="9" x2="4" y2="9"></line>
              <line x1="2" y1="14" x2="4" y2="14"></line>
            </svg>
          </div>
          <div class="card-content">
            <div class="card-title">{{ $t('adminDashboard.cpuMemory') }}</div>
            <div class="card-value">{{ cpuUsage }}% / {{ memoryUsage }}%{{ $t('adminDashboard.used') }}</div>
            <div class="card-description">
              <div class="resource-bar">
                <div class="resource-label">CPU:</div>
                <el-progress
                  :percentage="cpuUsage"
                  :show-text="false"
                  :color="cpuProgressColor"
                  :stroke-width="4"
                  class="resource-progress"
                ></el-progress>
              </div>
              <div class="resource-bar">
                <div class="resource-label">内存:</div>
                <el-progress
                  :percentage="memoryUsage"
                  :show-text="false"
                  :color="memoryProgressColor"
                  :stroke-width="4"
                  class="resource-progress"
                ></el-progress>
              </div>
            </div>
          </div>
        </div>

        <div class="status-card">
          <div class="card-icon email-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
          </div>
          <div class="card-content">
            <div class="card-title">{{ $t('adminDashboard.todayEmails') }}</div>
            <div class="card-value">{{ todayEmails.sent }}/{{ todayEmails.received }}</div>
            <div class="card-description">
              <div class="email-stats">
                <div class="email-stat-item">
                  <div class="stat-label">{{ $t('adminDashboard.sent') }}:</div>
                  <div class="stat-value">{{ todayEmails.sent }}</div>
                </div>
                <div class="email-stat-item">
                  <div class="stat-label">{{ $t('adminDashboard.received') }}:</div>
                  <div class="stat-value">{{ todayEmails.received }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="dashboard-sections">
        <div class="section">
          <div class="section-header">
            <h2 class="section-title">{{ $t('adminDashboard.recentActivity') }}</h2>
            <a href="#" class="view-all">{{ $t('adminDashboard.viewAll') }}</a>
          </div>
          <div class="activity-list">
            <div v-for="activity in recentActivities" :key="activity.id" class="activity-item">
              <div class="activity-icon"
                :class="activity.type"
              >
                <div v-if="activity.type === 'login'">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M13.21 18H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5.21"></path>
                  </svg>
                </div>
                <div v-else-if="activity.type === 'email'">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div v-else-if="activity.type === 'user'">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <div v-else-if="activity.type === 'system'">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                    <line x1="8" y1="21" x2="16" y2="21"></line>
                    <line x1="12" y1="17" x2="12" y2="21"></line>
                  </svg>
                </div>
              </div>
              <div class="activity-content">
                <div class="activity-text">{{ activity.message }}</div>
                <div class="activity-time">{{ formatTime(activity.timestamp) }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-header">
            <h2 class="section-title">{{ $t('adminDashboard.emailActivity') }}</h2>
            <a href="#" class="view-all">{{ $t('adminDashboard.viewAll') }}</a>
          </div>
          <div class="chart-container">
            <div id="emailChart" ref="emailChart" style="height: 300px; width: 100%;"></div>
          </div>
        </div>
      </div>

      <div class="dashboard-cards">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">{{ $t('adminDashboard.users') }}</h3>
            <a href="/admin/accounts" class="card-link">{{ $t('adminDashboard.manage') }}</a>
          </div>
          <div class="card-body">
            <div class="user-stats">
              <div class="user-stat-item">
                <div class="stat-number">{{ userStats.total }}</div>
                <div class="stat-label">{{ $t('adminDashboard.totalUsers') }}</div>
              </div>
              <div class="user-stat-item">
                <div class="stat-number">{{ userStats.active }}</div>
                <div class="stat-label">{{ $t('adminDashboard.activeUsers') }}</div>
              <div class="user-stat-item">
                <div class="stat-number">{{ userStats.admin }}</div>
                <div class="stat-label">{{ $t('adminDashboard.administrators') }}</div>
              </div>
              <div class="user-stat-item">
                <div class="stat-number">{{ userStats.newToday }}</div>
                <div class="stat-label">{{ $t('adminDashboard.newToday') }}</div>
              </div>
            </div>
            <div class="recent-users">
              <h4 class="recent-users-title">{{ $t('adminDashboard.recentUsers') }}</h4>
              <div class="recent-users-list">
                <div v-for="user in recentUsers" :key="user.id" class="recent-user-item">
                  <div class="user-avatar">{{ getInitials(user.username) }}</div>
                  <div class="user-info">
                    <div class="user-name">{{ user.username }}</div>
                    <div class="user-email">{{ user.email }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">{{ $t('adminDashboard.domains') }}</h3>
            <a href="/admin/domains" class="card-link">{{ $t('adminDashboard.manage') }}</a>
          </div>
          <div class="card-body">
            <div class="domain-list">
              <div v-for="domain in domains" :key="domain.id" class="domain-item">
                <div class="domain-info">
                  <div class="domain-name">{{ domain.name }}</div>
                  <div class="domain-status"
                    :class="domain.primary ? 'primary' : ''"
                  >
                    {{ domain.primary ? $t('adminDashboard.primaryDomain') : '' }}
                  </div>
                </div>
                <div class="domain-details">
                  <div class="domain-detail-item">
                    <span class="detail-label">{{ $t('adminDashboard.status') }}:</span>
                    <span class="detail-value"
                      :class="domain.status"
                    >{{ domain.status === 'active' ? $t('adminDashboard.active') : $t('adminDashboard.inactive') }}</span>
                  </div>
                  <div class="domain-detail-item">
                    <span class="detail-label">{{ $t('adminDashboard.users') }}:</span>
                    <span class="detail-value">{{ domain.userCount }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="add-domain">
              <el-button type="primary" size="small" @click="goToAddDomain">
                {{ $t('adminDashboard.addDomain') }}
              </el-button>
            </div>
          </div>
        </div>

        <div class="card alerts-card">
          <div class="card-header">
            <h3 class="card-title">{{ $t('adminDashboard.alerts') }}</h3>
            <a href="/admin/security" class="card-link">{{ $t('adminDashboard.viewAll') }}</a>
          </div>
          <div class="card-body">
            <div v-if="alerts.length === 0" class="no-alerts">
              {{ $t('adminDashboard.noAlerts') }}
            </div>
            <div v-else class="alerts-list">
              <div v-for="alert in alerts" :key="alert.id" class="alert-item"
                :class="alert.severity"
              >
                <div class="alert-icon">
                  <div v-if="alert.severity === 'critical'">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                  </div>
                  <div v-else-if="alert.severity === 'warning'">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                      <line x1="12" y1="9" x2="12" y2="13"></line>
                      <line x1="12" y1="17" x2="12.01" y2="17"></line>
                    </svg>
                  </div>
                  <div v-else>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                  </div>
                </div>
                <div class="alert-content">
                  <div class="alert-title">{{ alert.title }}</div>
                  <div class="alert-time">{{ formatTime(alert.timestamp) }}</div>
                </div>
                <div class="alert-action">
                  <a href="#" @click.prevent="dismissAlert(alert.id)">
                    {{ $t('adminDashboard.dismiss') }}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdminDashboard',
  data() {
    return {
      currentUser: {
        username: 'Admin',
        email: 'admin@example.com',
        role: 'admin'
      },
      serverStatus: 'online',
      lastCheckedTime: '刚刚',
      storageUsed: 12.5,
      storageTotal: 50,
      cpuUsage: 25,
      memoryUsage: 42,
      todayEmails: {
        sent: 127,
        received: 86
      },
      recentActivities: [
        {
          id: 1,
          type: 'login',
          message: 'admin@example.com 登录系统',
          timestamp: '2023-07-15T08:30:00Z'
        },
        {
          id: 2,
          type: 'user',
          message: '创建了新用户: john@example.com',
          timestamp: '2023-07-15T09:15:00Z'
        },
        {
          id: 3,
          type: 'email',
          message: '服务器接收了大量邮件 (15封/分钟)',
          timestamp: '2023-07-15T10:45:00Z'
        },
        {
          id: 4,
          type: 'system',
          message: 'SSL证书自动更新成功',
          timestamp: '2023-07-15T11:30:00Z'
        },
        {
          id: 5,
          type: 'login',
          message: 'john@example.com 登录系统',
          timestamp: '2023-07-15T13:20:00Z'
        }
      ],
      userStats: {
        total: 24,
        active: 18,
        admin: 3,
        newToday: 2
      },
      recentUsers: [
        {
          id: 1,
          username: '张三',
          email: 'zhangsan@example.com',
          createdAt: '2023-07-10T14:20:00Z'
        },
        {
          id: 2,
          username: '李四',
          email: 'lisi@example.com',
          createdAt: '2023-07-12T09:30:00Z'
        },
        {
          id: 3,
          username: '王五',
          email: 'wangwu@example.com',
          createdAt: '2023-07-14T16:45:00Z'
        }
      ],
      domains: [
        {
          id: 1,
          name: 'example.com',
          status: 'active',
          primary: true,
          userCount: 15
        },
        {
          id: 2,
          name: 'company.org',
          status: 'active',
          primary: false,
          userCount: 9
        },
        {
          id: 3,
          name: 'test.net',
          status: 'inactive',
          primary: false,
          userCount: 0
        }
      ],
      alerts: [
        {
          id: 1,
          title: '存储使用率超过80%',
          severity: 'warning',
          timestamp: '2023-07-15T14:30:00Z'
        },
        {
          id: 2,
          title: '检测到异常登录尝试',
          severity: 'critical',
          timestamp: '2023-07-15T12:15:00Z'
        }
      ],
      emailChart: null
    }
  },
  computed: {
    storagePercentage() {
      return Math.round((this.storageUsed / this.storageTotal) * 100)
    },
    storageProgressColor() {
      const percentage = this.storagePercentage
      if (percentage < 70) return '#67C23A'
      else if (percentage < 85) return '#E6A23C'
      else return '#F56C6C'
    },
    cpuProgressColor() {
      const usage = this.cpuUsage
      if (usage < 60) return '#67C23A'
      else if (usage < 80) return '#E6A23C'
      else return '#F56C6C'
    },
    memoryProgressColor() {
      const usage = this.memoryUsage
      if (usage < 60) return '#67C23A'
      else if (usage < 80) return '#E6A23C'
      else return '#F56C6C'
    }
  },
  mounted() {
    // 在实际项目中，这里会调用API获取真实数据
    this.initChart()
    this.startDataRefresh()
  },
  beforeDestroy() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval)
    }
  },
  methods: {
    initChart() {
      // 在实际项目中，这里会使用真实的图表库初始化图表
      // 例如使用 ECharts、Chart.js 等
      console.log('初始化邮件活动图表')
    },
    startDataRefresh() {
      // 在实际项目中，这里会设置定时刷新数据的定时器
      this.refreshInterval = setInterval(() => {
        this.refreshDashboardData()
      }, 60000) // 每分钟刷新一次
    },
    refreshDashboardData() {
      // 模拟数据刷新
      // 在实际项目中，这里会调用API获取最新数据
      console.log('刷新仪表盘数据')
      
      // 模拟CPU和内存使用率变化
      this.cpuUsage = Math.max(5, Math.min(95, this.cpuUsage + (Math.random() * 10 - 5)))
      this.memoryUsage = Math.max(10, Math.min(90, this.memoryUsage + (Math.random() * 8 - 4)))
    },
    formatTime(timestamp) {
      // 简化的时间格式化函数
      // 在实际项目中，建议使用 moment.js 或 dayjs 等库
      const date = new Date(timestamp)
      const now = new Date()
      const diffMinutes = Math.floor((now - date) / 60000)
      
      if (diffMinutes < 1) return '刚刚'
      else if (diffMinutes < 60) return `${diffMinutes} 分钟前`
      else if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)} 小时前`
      else return `${Math.floor(diffMinutes / 1440)} 天前`
    },
    getInitials(name) {
      return name ? name.charAt(0).toUpperCase() : '?'
    },
    goToAddDomain() {
      this.$router.push('/admin/domains/add')
    },
    dismissAlert(alertId) {
      this.alerts = this.alerts.filter(alert => alert.id !== alertId)
      this.$message.success('告警已忽略')
    }
  }
}
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding: 2rem 0;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1rem;
}

.dashboard-header {
  margin-bottom: 2rem;
}

.page-title {
  color: #2c3e50;
  font-size: 2.2rem;
  margin-bottom: 0.5rem;
}

.page-subtitle {
  color: #636e72;
  font-size: 1.1rem;
}

.status-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.status-card {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
  display: flex;
  align-items: center;
  transition: transform 0.3s ease;
}

.status-card:hover {
  transform: translateY(-2px);
}

.card-icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  color: white;
  font-size: 1.5rem;
}

.server-status-icon.status-online {
  background-color: #67c23a;
}

.server-status-icon.status-offline {
  background-color: #f56c6c;
}

.storage-icon {
  background-color: #667eea;
}

.cpu-icon {
  background-color: #764ba2;
}

.email-icon {
  background-color: #f093fb;
}

.card-content {
  flex: 1;
}

.card-title {
  color: #909399;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
}

.card-value {
  color: #2c3e50;
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.card-value.status-online {
  color: #67c23a;
}

.card-value.status-offline {
  color: #f56c6c;
}

.card-description {
  color: #909399;
  font-size: 0.85rem;
}

.usage-text {
  text-align: right;
  font-size: 0.8rem;
  margin-top: 0.25rem;
}

.resource-bar {
  display: flex;
  align-items: center;
  margin-bottom: 0.25rem;
}

.resource-label {
  width: 40px;
  font-size: 0.8rem;
  margin-right: 0.5rem;
}

.resource-progress {
  flex: 1;
}

.email-stats {
  display: flex;
  gap: 1rem;
}

.email-stat-item {
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 0.8rem;
  color: #909399;
}

.stat-value {
  font-size: 1rem;
  font-weight: 600;
  color: #2c3e50;
}

.dashboard-sections {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.section {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.section-title {
  color: #2c3e50;
  font-size: 1.2rem;
  margin: 0;
}

.view-all {
  color: #667eea;
  text-decoration: none;
  font-size: 0.9rem;
}

.view-all:hover {
  color: #764ba2;
  text-decoration: underline;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.activity-item {
  display: flex;
  align-items: flex-start;
}

.activity-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  flex-shrink: 0;
}

.activity-icon.login {
  background-color: #e6f7ff;
  color: #1890ff;
}

.activity-icon.email {
  background-color: #f6ffed;
  color: #52c41a;
}

.activity-icon.user {
  background-color: #fff7e6;
  color: #fa8c16;
}

.activity-icon.system {
  background-color: #f9f0ff;
  color: #722ed1;
}

.activity-content {
  flex: 1;
}

.activity-text {
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.activity-time {
  color: #909399;
  font-size: 0.85rem;
}

.chart-container {
  width: 100%;
  height: 300px;
}

.dashboard-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
}

.card {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #f0f0f0;
}

.card-title {
  color: #2c3e50;
  font-size: 1.1rem;
  margin: 0;
}

.card-link {
  color: #667eea;
  text-decoration: none;
  font-size: 0.9rem;
}

.card-link:hover {
  color: #764ba2;
  text-decoration: underline;
}

.card-body {
  padding: 1.5rem;
}

.user-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.user-stat-item {
  background-color: #f5f7fa;
  border-radius: 6px;
  padding: 1rem;
  text-align: center;
}

.stat-number {
  color: #2c3e50;
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.recent-users {
  margin-top: 1.5rem;
}

.recent-users-title {
  color: #2c3e50;
  font-size: 1rem;
  margin-bottom: 1rem;
}

.recent-users-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.recent-user-item {
  display: flex;
  align-items: center;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #667eea;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  margin-right: 1rem;
}

.user-info {
  flex: 1;
}

.user-name {
  color: #2c3e50;
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.user-email {
  color: #909399;
  font-size: 0.9rem;
}

.domain-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.domain-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: #f5f7fa;
  border-radius: 6px;
}

.domain-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.domain-name {
  color: #2c3e50;
  font-weight: 500;
}

.domain-status {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
}

.domain-status.primary {
  background-color: #e6f7ff;
  color: #1890ff;
}

.domain-details {
  display: flex;
  gap: 1.5rem;
}

.domain-detail-item {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.detail-label {
  color: #909399;
  font-size: 0.9rem;
}

.detail-value {
  color: #2c3e50;
  font-weight: 500;
}

.detail-value.active {
  color: #67c23a;
}

.detail-value.inactive {
  color: #f56c6c;
}

.add-domain {
  margin-top: 1.5rem;
  text-align: center;
}

.no-alerts {
  text-align: center;
  color: #909399;
  padding: 2rem;
}

.alerts-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.alert-item {
  display: flex;
  align-items: center;
  padding: 1rem;
  border-radius: 6px;
}

.alert-item.critical {
  background-color: #fff1f0;
  border: 1px solid #ffccc7;
}

.alert-item.warning {
  background-color: #fffbe6;
  border: 1px solid #ffe58f;
}

.alert-item.info {
  background-color: #f0f2f5;
  border: 1px solid #dcdfe6;
}

.alert-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  flex-shrink: 0;
}

.alert-item.critical .alert-icon {
  background-color: #fef0f0;
  color: #ff4d4f;
}

.alert-item.warning .alert-icon {
  background-color: #fff9e6;
  color: #faad14;
}

.alert-item.info .alert-icon {
  background-color: #e6f7ff;
  color: #1890ff;
}

.alert-content {
  flex: 1;
}

.alert-title {
  color: #2c3e50;
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.alert-time {
  color: #909399;
  font-size: 0.85rem;
}

.alert-action a {
  color: #667eea;
  text-decoration: none;
  font-size: 0.9rem;
}

.alert-action a:hover {
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .container {
    max-width: 1200px;
  }
  
  .dashboard-sections {
    grid-template-columns: 1fr;
  }
  
  .dashboard-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .admin-dashboard {
    padding: 1rem 0;
  }
  
  .page-title {
    font-size: 1.8rem;
  }
  
  .status-cards {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .dashboard-cards {
    grid-template-columns: 1fr;
  }
  
  .user-stats {
    grid-template-columns: 1fr;
  }
  
  .domain-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .domain-details {
    align-self: stretch;
    justify-content: space-between;
  }
  
  .activity-text {
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 0.75rem;
  }
  
  .page-title {
    font-size: 1.5rem;
  }
  
  .status-card,
  .section,
  .card-body {
    padding: 1rem;
  }
  
  .card-header {
    padding: 1rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }
  
  .resource-bar {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .resource-label {
    margin-bottom: 0.5rem;
  }
  
  .email-stats {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .domain-details {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .alert-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .alert-action {
    align-self: stretch;
    text-align: right;
  }
}
</style>