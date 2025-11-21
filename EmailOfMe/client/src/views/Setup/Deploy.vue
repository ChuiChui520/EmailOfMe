<template>
  <div class="deploy-container">
    <div class="container">
      <div v-if="!deploying && !deployCompleted" class="deploy-form-section">
        <h1 class="page-title">{{ $t('serverDeploy.title') }}</h1>
        <p class="page-description">{{ $t('serverDeploy.description') }}</p>
        <
        <el-form
          ref="deployForm"
          :model="deployConfig"
          :rules="rules"
          label-position="top"
          class="deploy-form"
        >
          <el-divider>{{ $t('serverDeploy.serverConfig') }}</el-divider>
          <
          <el-form-item label="服务器IP地址" prop="serverIp"
            :rules="[{ required: true, message: '请输入服务器IP地址', trigger: 'blur' }]"
          >
            <el-input
              v-model="deployConfig.serverIp"
              placeholder="请输入服务器IP地址"
              prefix-icon="el-icon-office-building"
            ></el-input>
          </el-form-item>
          <
          <el-form-item label="SSH端口" prop="sshPort"
            :rules="[
              { required: true, message: '请输入SSH端口', trigger: 'blur' },
              { type: 'number', message: '请输入有效端口号', trigger: 'blur' }
            ]"
          >
            <el-input-number
              v-model.number="deployConfig.sshPort"
              :min="1"
              :max="65535"
              :step="1"
              style="width: 100%"
            ></el-input-number>
          </el-form-item>
          <
          <el-form-item label="SSH用户名" prop="sshUser"
            :rules="[{ required: true, message: '请输入SSH用户名', trigger: 'blur' }]"
          >
            <el-input
              v-model="deployConfig.sshUser"
              placeholder="默认为root"
              prefix-icon="el-icon-user"
            ></el-input>
          </el-form-item>
          <
          <el-form-item label="SSH验证方式" prop="authMethod"
            :rules="[{ required: true, message: '请选择SSH验证方式', trigger: 'change' }]"
          >
            <el-radio-group v-model="deployConfig.authMethod"
              @change="handleAuthMethodChange"
            >
              <el-radio label="password">密码验证<el-radio>
              <el-radio label="key">密钥验证<el-radio>
            <el-radio-group>
          </el-form-item>
          <
          <el-form-item
            v-if="deployConfig.authMethod === 'password'"
            label="SSH密码" prop="sshPassword"
            :rules="[{ required: true, message: '请输入SSH密码', trigger: 'blur' }]"
          >
            <el-input
              v-model="deployConfig.sshPassword"
              type="password"
              placeholder="请输入SSH密码"
              prefix-icon="el-icon-lock"
              show-password
            ></el-input>
          </el-form-item>
          <
          <el-form-item
            v-if="deployConfig.authMethod === 'key'"
            label="私钥文件" prop="sshKey"
          >
            <el-upload
              class="upload-demo"
              action="#"
              :auto-upload="false"
              :on-change="handleKeyUpload"
              accept=".pem,.key"
              drag
              :disabled="deploying"
            >
              <i class="el-icon-upload"></i>
              <div class="el-upload__text">将私钥文件拖到此处，或 <em>点击上传</em></div>
              <div class="el-upload__tip" slot="tip">
                支持.pem或.key格式的私钥文件
              </div>
            <el-upload>
            <el-input
              v-model="deployConfig.sshKeyPassword"
              type="password"
              placeholder="如果私钥有密码，请输入私钥密码"
              prefix-icon="el-icon-lock"
              show-password
              v-if="deployConfig.sshKey"
            ></el-input>
          </el-form-item>
          <
          <el-divider>{{ $t('serverDeploy.domainConfig') }}</el-divider>
          <
          <el-form-item label="主域名" prop="primaryDomain"
            :rules="[
              { required: true, message: '请输入主域名', trigger: 'blur' },
              { pattern: /^([a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.)+[a-zA-Z]{2,}$/, message: '请输入有效的域名格式', trigger: 'blur' }
            ]"
          >
            <el-input
              v-model="deployConfig.primaryDomain"
              placeholder="例如: example.com"
              prefix-icon="el-icon-s-home"
            ></el-input>
            <div class="form-tip">请确保您已拥有此域名的所有权和管理权限</div>
          </el-form-item>
          <
          <el-form-item label="管理员邮箱" prop="adminEmail"
            :rules="[
              { required: true, message: '请输入管理员邮箱', trigger: 'blur' },
              { type: 'email', message: '请输入有效的邮箱地址', trigger: 'blur' }
            ]"
          >
            <el-input
              v-model="deployConfig.adminEmail"
              placeholder="例如: admin@example.com"
              prefix-icon="el-icon-message"
            ></el-input>
          </el-form-item>
          <
          <el-form-item label="管理员密码" prop="adminPassword"
            :rules="[
              { required: true, message: '请输入管理员密码', trigger: 'blur' },
              { min: 8, message: '密码长度不能少于8位', trigger: 'blur' }
            ]"
          >
            <el-input
              v-model="deployConfig.adminPassword"
              type="password"
              placeholder="请设置管理员密码（至少8位）"
              prefix-icon="el-icon-lock"
              show-password
            ></el-input>
          </el-form-item>
          <
          <el-divider>{{ $t('serverDeploy.mailConfig') }}</el-divider>
          <
          <el-form-item label="单个邮箱存储限制（MB）" prop="mailQuota"
            :rules="[
              { required: true, message: '请输入存储限制', trigger: 'blur' },
              { type: 'number', min: 100, message: '最小存储限制为100MB', trigger: 'blur' }
            ]"
          >
            <el-input-number
              v-model.number="deployConfig.mailQuota"
              :min="100"
              :max="102400"
              :step="100"
              style="width: 100%"
            ></el-input-number>
            <div class="form-tip">默认1000MB（1GB）</div>
          </el-form-item>
          <
          <el-form-item label="每小时最大发送量" prop="maxHourlyEmails"
            :rules="[
              { required: true, message: '请输入每小时最大发送量', trigger: 'blur' },
              { type: 'number', min: 10, message: '最小发送量为10封/小时', trigger: 'blur' }
            ]"
          >
            <el-input-number
              v-model.number="deployConfig.maxHourlyEmails"
              :min="10"
              :max="1000"
              :step="10"
              style="width: 100%"
            ></el-input-number>
            <div class="form-tip">默认100封/小时，设置合理的发送限制避免被标记为垃圾邮件</div>
          </el-form-item>
          <
          <el-form-item label="附件大小限制（MB）" prop="maxAttachmentSize"
            :rules="[
              { required: true, message: '请输入附件大小限制', trigger: 'blur' },
              { type: 'number', min: 1, message: '最小附件大小限制为1MB', trigger: 'blur' }
            ]"
          >
            <el-input-number
              v-model.number="deployConfig.maxAttachmentSize"
              :min="1"
              :max="50"
              :step="1"
              style="width: 100%"
            ></el-input-number>
            <div class="form-tip">默认25MB，建议根据服务器带宽合理设置</div>
          </el-form-item>
          <
          <el-form-item label="SSL证书申请" prop="sslEnabled"
          >
            <el-switch
              v-model="deployConfig.sslEnabled"
              active-text="开启"
              inactive-text="关闭"
            ></el-switch>
            <div class="form-tip"
              v-if="deployConfig.sslEnabled"
            >将自动申请和配置Let's Encrypt免费SSL证书，确保邮件传输安全</div>
          </el-form-item>
          <
          <el-form-item
            v-if="deployConfig.sslEnabled"
            label="证书有效期提醒" prop="sslReminderEnabled"
          >
            <el-switch
              v-model="deployConfig.sslReminderEnabled"
              active-text="开启"
              inactive-text="关闭"
            ></el-switch>
            <div class="form-tip">证书到期前7天发送提醒邮件到管理员邮箱</div>
          </el-form-item>
          <
          <el-form-item class="agreement-item"
            prop="agreement"
            :rules="[{ required: true, message: '请阅读并同意服务条款', trigger: 'change' }]"
          >
            <el-checkbox v-model="deployConfig.agreement"
              disabled="deploying"
            >
              我已阅读并同意
              <a href="#" @click.prevent="showTermsDialog">《服务条款》</a>和
              <a href="#" @click.prevent="showPrivacyDialog">《隐私政策》</a>
            <el-checkbox>
          </el-form-item>
          <
          <el-form-item class="form-actions"
            v-if="!deploying"
          >
            <el-button
              type="primary"
              @click="startDeployment"
              :loading="deploying"
              :disabled="!deployConfig.agreement"
              size="large"
            >
              {{ $t('serverDeploy.startDeploy') }}
            </el-button>
            <el-button
              @click="cancelDeployment"
              :disabled="deploying"
              size="large"
            >
              {{ $t('common.cancel') }}
            </el-button>
          </el-form-item>
          <
        <el-form>
      </div>
      <
      <div v-else-if="deploying" class="deploy-progress-section">
        <h2 class="progress-title">{{ $t('serverDeploy.deploying') }}</h2>
        <p class="progress-description">{{ $t('serverDeploy.deployingDescription') }}</p>
        <
        <el-progress
          :percentage="deploymentProgress"
          :format="formatProgress"
          status="primary"
          :color="customProgressColor"
          :stroke-width="18"
          class="deploy-progress"
        ></el-progress>
        <
        <div class="progress-steps"
          v-if="currentStep"
        >
          <div class="current-step">
            <span class="step-number">{{ currentStepNumber }}</span>
            <span class="step-title">{{ currentStep.title }}</span>
          </div>
          <p class="step-description">{{ currentStep.description }}</p>
        </div>
        <
        <div class="deployment-log"
          v-if="deploymentLog.length > 0"
        >
          <h4 class="log-title">{{ $t('serverDeploy.deploymentLog') }}</h4>
          <div class="log-content"
            ref="logContainer"
          >
            <div
              v-for="(log, index) in deploymentLog"
              :key="index"
              :class="['log-item', log.type]"
            >
              <span class="log-time">{{ log.time }}</span>
              <span class="log-message">{{ log.message }}</span>
            </div>
          </div>
        </div>
        <
        <div class="deployment-actions"
          v-if="!deployCompleted"
        >
          <el-button
            type="danger"
            @click="cancelDeployment"
            :disabled="cancellingDeployment"
            confirm="确认取消部署？"
          >
            {{ $t('serverDeploy.cancelDeployment') }}
          </el-button>
          <el-tooltip
            content="复制日志"
            placement="top"
          >
            <el-button
              @click="copyDeploymentLog"
            >
              <el-icon type="el-icon-document-copy"></el-icon>
            </el-button>
          <el-tooltip>
        </div>
      </div>
      <
      <div v-else-if="deployCompleted" class="deploy-complete-section">
        <div class="complete-icon">
          <el-icon class="success-icon">success-circle</el-icon>
        </div>
        <h2 class="complete-title">{{ $t('serverDeploy.deployComplete') }}</h2>
        <p class="complete-description">{{ $t('serverDeploy.deployCompleteDescription') }}</p>
        <
        <div class="complete-info-card">
          <h3 class="info-title">{{ $t('serverDeploy.serverInfo') }}</h3>
          <div class="info-items">
            <div class="info-item">
              <span class="info-label">{{ $t('serverDeploy.domain') }}：</span>
              <span class="info-value">{{ deployConfig.primaryDomain }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">{{ $t('serverDeploy.adminAccount') }}：</span>
              <span class="info-value">{{ deployConfig.adminEmail }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">{{ $t('serverDeploy.smtpServer') }}：</span>
              <span class="info-value">smtp.{{ deployConfig.primaryDomain }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">{{ $t('serverDeploy.imapServer') }}：</span>
              <span class="info-value">imap.{{ deployConfig.primaryDomain }}</span>
            </div>
          </div>
        </div>
        <
        <div class="next-steps">
          <h3 class="steps-title">{{ $t('serverDeploy.nextSteps') }}</h3>
          <ol class="steps-list">
            <li class="step-item">
              <el-icon class="step-icon">-circle-check</el-icon>
              {{ $t('serverDeploy.step1') }}
            </li>
            <li class="step-item">
              <el-icon class="step-icon">-circle-check</el-icon>
              {{ $t('serverDeploy.step2') }}
            </li>
            <li class="step-item">
              <el-icon class="step-icon">-circle-check</el-icon>
              {{ $t('serverDeploy.step3') }}
            </li>
          <ol>
        </div>
        <
        <div class="complete-actions">
          <el-button
            type="primary"
            @click="goToMailBox"
            size="large"
          >
            {{ $t('serverDeploy.goToMailBox') }}
          </el-button>
          <el-button
            @click="goToDashboard"
            size="large"
          >
            {{ $t('serverDeploy.goToDashboard') }}
          </el-button>
        </div>
      </div>
      <
    </div>
    <
    <!-- 服务条款对话框 -->
    <el-dialog
      :title="$t('serverDeploy.termsTitle')"
      :visible.sync="showTerms"
      width="80%"
      :close-on-click-modal="false"
    >
      <div class="terms-content">
        <h3>服务条款内容</h3>
        <p>此处放置详细的服务条款内容...</p>
      </div>
    </el-dialog>
    <
    <!-- 隐私政策对话框 -->
    <el-dialog
      :title="$t('serverDeploy.privacyTitle')"
      :visible.sync="showPrivacy"
      width="80%"
      :close-on-click-modal="false"
    >
      <div class="privacy-content">
        <h3>隐私政策内容</h3>
        <p>此处放置详细的隐私政策内容...</p>
      </div>
    </el-dialog>
    <
  </div>
</template>

<script>
export default {
  name: 'DeployServer',
  data() {
    return {
      deployConfig: {
        // 服务器配置
        serverIp: '',
        sshPort: 22,
        sshUser: 'root',
        authMethod: 'password',
        sshPassword: '',
        sshKey: null,
        sshKeyPassword: '',
        
        // 域名配置
        primaryDomain: '',
        adminEmail: '',
        adminPassword: '',
        
        // 邮件服务器配置
        mailQuota: 1000, // 1GB
        maxHourlyEmails: 100,
        maxAttachmentSize: 25,
        sslEnabled: true,
        sslReminderEnabled: true,
        
        // 协议同意
        agreement: false
      },
      rules: {},
      deploying: false,
      deployingProcess: null,
      deploymentProgress: 0,
      deploymentLog: [],
      deployCompleted: false,
      cancellingDeployment: false,
      currentStep: null,
      currentStepNumber: 0,
      showTerms: false,
      showPrivacy: false,
      
      // 部署步骤定义
      deploymentSteps: [
        {
          title: '连接服务器',
          description: '正在尝试连接到您的服务器...',
          expectedDuration: 5
        },
        {
          title: '环境检测',
          description: '正在检测服务器环境和依赖...',
          expectedDuration: 10
        },
        {
          title: '安装依赖',
          description: '正在安装必要的软件包和依赖...',
          expectedDuration: 15
        },
        {
          title: '配置邮件服务器',
          description: '正在配置Postfix邮件服务器...',
          expectedDuration: 10
        },
        {
          title: '配置IMAP/POP3',
          description: '正在配置Dovecot服务...',
          expectedDuration: 8
        },
        {
          title: '配置认证',
          description: '正在设置SASL认证机制...',
          expectedDuration: 5
        },
        {
          title: '申请SSL证书',
          description: '正在申请Let\'s Encrypt SSL证书...',
          expectedDuration: 10
        },
        {
          title: '配置DNS记录',
          description: '正在生成并配置必要的DNS记录...',
          expectedDuration: 5
        },
        {
          title: '创建管理员账户',
          description: '正在创建管理员账户...',
          expectedDuration: 3
        },
        {
          title: '服务启动',
          description: '正在启动并配置邮件服务...',
          expectedDuration: 7
        },
        {
          title: '部署完成',
          description: '邮件服务器部署已完成！',
          expectedDuration: 1
        }
      ]
    }
  },
  computed: {
    customProgressColor() {
      const colors = ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C', '#909399']
      return (percentage) => {
        if (percentage < 30) return colors[0]
        else if (percentage < 60) return colors[1]
        else if (percentage < 90) return colors[2]
        else return colors[1]
      }
    }
  },
  methods: {
    formatProgress(percentage) {
      return `${percentage}%`
    },
    handleAuthMethodChange() {
      this.deployConfig.sshPassword = ''
      this.deployConfig.sshKey = null
      this.deployConfig.sshKeyPassword = ''
    },
    handleKeyUpload(file) {
      this.deployConfig.sshKey = file
      return false // 阻止自动上传
    },
    showTermsDialog() {
      this.showTerms = true
    },
    showPrivacyDialog() {
      this.showPrivacy = true
    },
    addLog(message, type = 'info') {
      const now = new Date()
      const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`
      
      this.deploymentLog.push({
        time: timeString,
        message: message,
        type: type
      })
      
      // 自动滚动到日志底部
      this.$nextTick(() => {
        const logContainer = this.$refs.logContainer
        if (logContainer) {
          logContainer.scrollTop = logContainer.scrollHeight
        }
      })
    },
    setCurrentStep(stepIndex) {
      if (stepIndex < this.deploymentSteps.length) {
        this.currentStepNumber = stepIndex + 1
        this.currentStep = this.deploymentSteps[stepIndex]
        this.addLog(`开始执行: ${this.currentStep.title}`)
      }
    },
    async simulateDeployment() {
      // 实际项目中，这里会调用API进行部署
      // 这里模拟部署过程
      
      this.deploying = true
      this.deploymentProgress = 0
      this.deploymentLog = []
      this.addLog('开始部署邮件服务器...', 'success')
      
      // 计算总时间
      const totalDuration = this.deploymentSteps.reduce((sum, step) => sum + step.expectedDuration, 0)
      let accumulatedTime = 0
      
      try {
        // 逐步执行部署步骤
        for (let i = 0; i < this.deploymentSteps.length; i++) {
          if (this.cancellingDeployment) {
            throw new Error('部署已取消')
          }
          
          this.setCurrentStep(i)
          
          // 模拟步骤执行
          await new Promise(resolve => setTimeout(resolve, this.deploymentSteps[i].expectedDuration * 1000))
          
          // 更新进度
          accumulatedTime += this.deploymentSteps[i].expectedDuration
          this.deploymentProgress = Math.round((accumulatedTime / totalDuration) * 100)
          
          // 添加步骤完成日志
          this.addLog(`${this.deploymentSteps[i].title} 完成`, 'success')
          
          // 模拟一些随机日志
          if (Math.random() > 0.5) {
            this.addLog(`正在配置...`, 'info')
          }
        }
        
        // 部署完成
        this.deployCompleted = true
        this.deploymentProgress = 100
        this.addLog('邮件服务器部署成功完成！', 'success')
        
      } catch (error) {
        this.deploymentProgress = 0
        this.addLog(`部署失败: ${error.message}`, 'error')
        this.$message.error(`部署失败: ${error.message}`)
      } finally {
        this.deploying = false
        this.cancellingDeployment = false
      }
    },
    startDeployment() {
      this.$refs.deployForm.validate((valid) => {
        if (valid) {
          this.$confirm('确定开始部署吗？部署过程可能需要几分钟时间，请耐心等待。', '部署确认', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            // 开始模拟部署
            this.simulateDeployment()
          }).catch(() => {
            // 取消部署
          })
        }
      })
    },
    cancelDeployment() {
      if (this.deploying) {
        this.$confirm('确定要取消部署吗？这可能会导致服务器状态不一致。', '取消部署确认', {
          confirmButtonText: '确定取消',
          cancelButtonText: '继续部署',
          type: 'warning'
        }).then(() => {
          this.cancellingDeployment = true
          this.addLog('正在取消部署...', 'warning')
          
          // 实际项目中，这里会调用API取消部署
          setTimeout(() => {
            this.deploying = false
            this.cancellingDeployment = false
            this.addLog('部署已取消', 'warning')
            this.$message.warning('部署已取消')
          }, 2000)
        }).catch(() => {
          // 继续部署
        })
      } else {
        // 返回上一页
        this.$router.push('/setup/guide')
      }
    },
    copyDeploymentLog() {
      const logText = this.deploymentLog.map(log => `[${log.time}] ${log.message}`).join('\n')
      
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(logText).then(() => {
          this.$message.success('日志已复制到剪贴板')
        }).catch(err => {
          console.error('复制失败:', err)
          this.$message.error('复制失败，请手动复制')
        })
      } else {
        // 降级方案
        const textArea = document.createElement('textarea')
        textArea.value = logText
        textArea.style.position = 'fixed'
        textArea.style.left = '-999999px'
        textArea.style.top = '-999999px'
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        
        try {
          document.execCommand('copy')
          this.$message.success('日志已复制到剪贴板')
        } catch (err) {
          console.error('复制失败:', err)
          this.$message.error('复制失败，请手动复制')
        } finally {
          document.body.removeChild(textArea)
        }
      }
    },
    goToMailBox() {
      // 跳转到邮箱页面
      this.$router.push('/mailbox')
    },
    goToDashboard() {
      // 跳转到控制台页面
      this.$router.push('/admin/dashboard')
    }
  }
}
</script>

<style scoped>
.deploy-container {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding: 2rem 0;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1rem;
}

.page-title {
  color: #2c3e50;
  font-size: 2rem;
  margin-bottom: 1rem;
  text-align: center;
}

.page-description {
  color: #636e72;
  text-align: center;
  margin-bottom: 2rem;
  font-size: 1.1rem;
  line-height: 1.6;
}

.deploy-form {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  padding: 2rem;
}

.form-tip {
  color: #909399;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

.agreement-item {
  margin-top: 1.5rem;
}

.form-actions {
  margin-top: 2rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.el-divider {
  margin: 2rem 0;
}

/* 部署进度页面样式 */
.deploy-progress-section {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  padding: 2rem;
}

.progress-title {
  color: #2c3e50;
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
  text-align: center;
}

.progress-description {
  color: #636e72;
  text-align: center;
  margin-bottom: 2rem;
}

.deploy-progress {
  margin-bottom: 2rem;
}

.progress-steps {
  background-color: #f0f2f5;
  padding: 1.5rem;
  border-radius: 6px;
  margin-bottom: 2rem;
}

.current-step {
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
}

.step-number {
  background-color: #667eea;
  color: white;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 0.75rem;
  font-weight: 600;
  font-size: 0.9rem;
}

.step-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2c3e50;
}

.step-description {
  color: #636e72;
  margin: 0;
  padding-left: 36px;
}

.deployment-log {
  background-color: #fafafa;
  border-radius: 6px;
  padding: 1rem;
  margin-bottom: 1.5rem;
}

.log-title {
  margin-top: 0;
  margin-bottom: 1rem;
  color: #2c3e50;
  font-size: 1.1rem;
}

.log-content {
  max-height: 300px;
  overflow-y: auto;
  background-color: #001529;
  border-radius: 4px;
  padding: 1rem;
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 0.9rem;
}

.log-item {
  margin-bottom: 0.5rem;
  display: flex;
  align-items: flex-start;
}

.log-time {
  color: #909399;
  margin-right: 0.75rem;
  flex-shrink: 0;
}

.log-message {
  color: #f0f0f0;
  flex: 1;
}

.log-item.info .log-message {
  color: #a0aec0;
}

.log-item.success .log-message {
  color: #68d391;
}

.log-item.warning .log-message {
  color: #ecc94b;
}

.log-item.error .log-message {
  color: #fc8181;
}

.deployment-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

/* 部署完成页面样式 */
.deploy-complete-section {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  padding: 3rem 2rem;
  text-align: center;
}

.complete-icon {
  margin-bottom: 1.5rem;
}

.success-icon {
  font-size: 4rem;
  color: #67c23a;
  animation: success-animation 1s ease-in-out;
}

@keyframes success-animation {
  0% { transform: scale(0.5); opacity: 0; }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); opacity: 1; }
}

.complete-title {
  color: #2c3e50;
  font-size: 2rem;
  margin-bottom: 1rem;
}

.complete-description {
  color: #636e72;
  margin-bottom: 2rem;
  line-height: 1.6;
}

.complete-info-card {
  background-color: #f0f2f5;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  text-align: left;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}

.info-title {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 1rem;
  text-align: center;
}

.info-items {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e8e8e8;
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-weight: 500;
  color: #2c3e50;
}

.info-value {
  color: #667eea;
  font-family: 'Consolas', 'Monaco', monospace;
  word-break: break-all;
}

.next-steps {
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.steps-title {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 1rem;
}

.steps-list {
  list-style: none;
  padding: 0;
  text-align: left;
}

.step-item {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  color: #636e72;
  line-height: 1.5;
}

.step-icon {
  color: #67c23a;
  margin-right: 0.75rem;
  font-size: 1.2rem;
}

.complete-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .deploy-form {
    padding: 1.5rem;
  }
  
  .deploy-progress-section,
  .deploy-complete-section {
    padding: 1.5rem;
  }
  
  .page-title {
    font-size: 1.8rem;
  }
  
  .form-actions,
  .deployment-actions,
  .complete-actions {
    flex-direction: column;
  }
  
  .info-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
  
  .info-value {
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .deploy-container {
    padding: 1rem 0;
  }
  
  .deploy-form,
  .deploy-progress-section,
  .deploy-complete-section {
    padding: 1rem;
  }
  
  .page-title {
    font-size: 1.5rem;
  }
  
  .complete-title {
    font-size: 1.8rem;
  }
  
  .log-content {
    font-size: 0.8rem;
  }
}
</style>