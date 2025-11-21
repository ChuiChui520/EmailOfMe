<template>
  <div class="setup-guide-container">
    <div class="container">
      <div class="setup-sidebar">
        <div class="setup-steps">
          <div class="step-item"
            :class="{ active: currentStep === 'domain' }"
            @click="currentStep = 'domain'"
          >
            <div class="step-number">1</div>
            <div class="step-text">{{ $t('setupGuide.domain.title') }}</div>
          </div>
          <div class="step-item"
            :class="{ active: currentStep === 'server' }"
            @click="currentStep = 'server'"
          >
            <div class="step-number">2</div>
            <div class="step-text">{{ $t('setupGuide.server.title') }}</div>
          </div>
          <div class="step-item"
            :class="{ active: currentStep === 'dns' }"
            @click="currentStep = 'dns'"
          >
            <div class="step-number">3</div>
            <div class="step-text">{{ $t('setupGuide.dnsSetup.title') }}</div>
          </div>
          <div class="step-item"
            :class="{ active: currentStep === 'port' }"
            @click="currentStep = 'port'"
          >
            <div class="step-number">4</div>
            <div class="step-text">{{ $t('setupGuide.portCheck.title') }}</div>
          </div>
        </div>
      </div>

      <div class="setup-content">
        <!-- 域名准备步骤 -->
        <div v-if="currentStep === 'domain'" class="step-content">
          <h2>{{ $t('setupGuide.domain.title') }}</h2>
          <p class="step-description">{{ $t('setupGuide.domain.description') }}</p>
          <div class="domain-checker">
            <el-input
              v-model="domainToCheck"
              placeholder="请输入您的域名 (例如: example.com)"
              prefix-icon="el-icon-document"
              style="width: 300px; margin-right: 10px"
            ></el-input>
            <el-button type="primary" @click="checkDomain" :loading="checkingDomain">
              {{ $t('setupGuide.domain.check') }}
            </el-button>
          </div>
          <div v-if="domainStatus" class="domain-status"
            :class="{ 'status-available': domainStatus.available, 'status-unavailable': !domainStatus.available }"
          >
            <div class="status-icon">
              <el-icon v-if="domainStatus.available" class="success">success</el-icon>
              <el-icon v-else class="error">error</el-icon>
            </div>
            <div class="status-text">
              {{ $t('setupGuide.domain.status') }}: 
              <strong>{{ domainStatus.available ? $t('setupGuide.domain.available') : $t('setupGuide.domain.unavailable') }}</strong>
            </div>
            <div v-if="domainStatus.message" class="status-message">{{ domainStatus.message }}</div>
          </div>
          <div class="domain-tips">
            <h4>域名选择提示：</h4>
            <ul>
              <li>请确保您拥有域名的所有权和管理权限</li>
              <li>已备案的域名更适合在中国大陆使用，可避免邮件发送限制</li>
              <li>选择简短易记的域名，便于您的联系人记忆和使用</li>
            </ul>
          </div>
        </div>

        <!-- 服务器准备步骤 -->
        <div v-if="currentStep === 'server'" class="step-content">
          <h2>{{ $t('setupGuide.server.title') }}</h2>
          <p class="step-description">您需要一台支持以下配置的服务器：</p>
          <div class="server-recommendations">
            <div class="recommendation-item">
              <div class="recommendation-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                  <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                  <line x1="6" y1="6" x2="6" y2="6"></line>
                  <line x1="6" y1="18" x2="6" y2="18"></line>
                </svg>
              </div>
              <div class="recommendation-content">
                <h4>{{ $t('setupGuide.server.minMemory') }}</h4>
                <p>建议使用4GB以上内存以获得更好的性能和稳定性</p>
              </div>
            </div>
            <div class="recommendation-item">
              <div class="recommendation-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 22h20M2 10h20M12 22V10M12 22V2M8 6l8 0"></path>
                </svg>
              </div>
              <div class="recommendation-content">
                <h4>{{ $t('setupGuide.server.minDisk') }}</h4>
                <p>根据用户数量和邮件存储需求，建议选择SSD存储以提高性能</p>
              </div>
            </div>
            <div class="recommendation-item">
              <div class="recommendation-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <div class="recommendation-content">
                <h4>{{ $t('setupGuide.server.supportedOS') }}</h4>
                <p>推荐使用Ubuntu 20.04 LTS或CentOS 8，稳定性和兼容性更好</p>
              </div>
            </div>
          </div>
          <div class="server-providers">
            <h4>推荐的云服务器提供商：</h4>
            <div class="providers-list">
              <div class="provider-item">阿里云</div>
              <div class="provider-item">腾讯云</div>
              <div class="provider-item">华为云</div>
              <div class="provider-item">AWS</div>
              <div class="provider-item">Google Cloud</div>
              <div class="provider-item">Vultr</div>
            </div>
          </div>
          <div class="ssh-info">
            <h4>{{ $t('setupGuide.server.sshInfo') }}：</h4>
            <p>部署时您需要准备以下信息：</p>
            <ul>
              <li>服务器IP地址（公网）</li>
              <li>SSH端口（通常为22）</li>
              <li>SSH用户名（通常为root或admin）</li>
              <li>SSH密码或密钥文件
                <strong style="color: #ff6b6b; margin-left: 10px;">请确保安全保存这些信息！</strong>
              </li>
            </ul>
          </div>
        </div>

        <!-- DNS设置指南步骤 -->
        <div v-if="currentStep === 'dns'" class="step-content">
          <h2>{{ $t('setupGuide.dnsSetup.title') }}</h2>
          <p class="step-description">正确配置DNS记录是确保邮件服务器正常工作的关键步骤：</p>
          <div class="dns-records">
            <div class="dns-record-item">
              <h4>{{ $t('setupGuide.dnsSetup.mxRecord') }}</h4>
              <p class="record-description">邮件交换记录，指定处理邮件的服务器</p>
              <div class="record-example">
                <strong>示例：</strong>
                <table class="record-table">
                  <tbody>
                    <tr>
                      <td>主机记录<td>
                      <td>类型<td>
                      <td>记录值<td>
                      <td>优先级<td>
                    </tr>
                    <tr>
                      <td>@<td>
                      <td>MX<td>
                      <td>mail.example.com<td>
                      <td>10<td>
                    </tr>
                  <tbody>
                <table>
              </div>
            </div>

            <div class="dns-record-item">
              <h4>{{ $t('setupGuide.dnsSetup.spfRecord') }}</h4>
              <p class="record-description">发件人策略框架，防止邮件伪造和被标记为垃圾邮件</p>
              <div class="record-example">
                <strong>示例：</strong>
                <table class="record-table">
                  <tbody>
                    <tr>
                      <td>主机记录<td>
                      <td>类型<td>
                      <td>记录值<td>
                    </tr>
                    <tr>
                      <td>@<td>
                      <td>TXT<td>
                      <td>v=spf1 ip4:您的服务器IP ~all<td>
                    </tr>
                  <tbody>
                <table>
              </div>
            </div>

            <div class="dns-record-item">
              <h4>{{ $t('setupGuide.dnsSetup.dkimRecord') }}</h4>
              <p class="record-description">域名密钥识别邮件，用于验证邮件真实性和完整性</p>
              <div class="record-example">
                <strong>部署后自动生成具体配置</strong>
              </div>
            </div>

            <div class="dns-record-item">
              <h4>{{ $t('setupGuide.dnsSetup.dmarcRecord') }}</h4>
              <p class="record-description">基于域名的消息认证、报告和一致性，增强邮件安全性</p>
              <div class="record-example">
                <strong>示例：</strong>
                <table class="record-table">
                  <tbody>
                    <tr>
                      <td>主机记录<td>
                      <td>类型<td>
                      <td>记录值<td>
                    </tr>
                    <tr>
                      <td>_dmarc<td>
                      <td>TXT<td>
                      <td>p=none; rua=mailto:dmarc-reports@example.com<td>
                    </tr>
                  <tbody>
                <table>
              </div>
            </div>
          </div>
          <div class="dns-tutorials">
            <h4>{{ $t('setupGuide.dnsSetup.tutorials') }}：</h4>
            <div class="tutorials-list">
              <div class="tutorial-item">
                <a href="#" @click.prevent="showTutorial('alicloud')">阿里云DNS配置教程</a>
              </div>
              <div class="tutorial-item">
                <a href="#" @click.prevent="showTutorial('tencent')">腾讯云DNS配置教程</a>
              </div>
              <div class="tutorial-item">
                <a href="#" @click.prevent="showTutorial('huawei')">华为云DNS配置教程</a>
              </div>
              <div class="tutorial-item">
                <a href="#" @click.prevent="showTutorial('godaddy')">GoDaddy DNS配置教程</a>
              </div>
            </div>
          </div>
        </div>

        <!-- 端口检查步骤 -->
        <div v-if="currentStep === 'port'" class="step-content">
          <h2>{{ $t('setupGuide.portCheck.title') }}</h2>
          <p class="step-description">请确保您的服务器已开放以下必要端口：</p>
          <div class="port-checker">
            <el-input
              v-model="serverIp"
              placeholder="请输入您的服务器IP地址"
              prefix-icon="el-icon-office-building"
              style="width: 300px; margin-right: 10px"
            ></el-input>
            <el-button type="primary" @click="checkPorts" :loading="checkingPorts">
              {{ $t('setupGuide.portCheck.checking') }}
            </el-button>
          </div>
          <div v-if="checkingPorts" class="checking-status">
            <el-loading text="正在检查所有必要端口..." :fullscreen="false"></el-loading>
          </div>
          <div v-if="portsStatus && !checkingPorts" class="ports-status">
            <div class="port-list">
              <div v-for="(port, key) in portsStatus.ports" :key="key" class="port-item"
                :class="{ 'port-open': port.open, 'port-closed': !port.open }"
              >
                <div class="port-icon">
                  <el-icon v-if="port.open" class="success">success</el-icon>
                  <el-icon v-else class="error">error</el-icon>
                </div>
                <div class="port-info">
                  <div class="port-name">{{ $t('setupGuide.portCheck.ports')[key] }}</div>
                  <div class="port-status">
                    {{ port.open ? $t('setupGuide.portCheck.open') : $t('setupGuide.portCheck.closed') }}
                  </div>
                </div>
                <div v-if="!port.open" class="port-fix">
                  <a href="#" @click.prevent="showPortFix(key)">修复建议</a>
                </div>
              </div>
            </div>
            <div class="check-summary"
              :class="{ 'summary-success': portsStatus.allOpen, 'summary-warning': !portsStatus.allOpen }"
            >
              <div class="summary-icon">
                <el-icon v-if="portsStatus.allOpen" class="success">success-circle</el-icon>
                <el-icon v-else class="warning">warning-circle</el-icon>
              </div>
              <div class="summary-text">
                {{ portsStatus.allOpen ? '所有端口检查通过' : '有部分端口未开放，请修复后再进行部署' }}
              </div>
            </div>
          </div>
          <div class="firewall-tips">
            <h4>防火墙配置提示：</h4>
            <ul>
              <li>请确保服务器操作系统防火墙（如iptables、ufw、Windows防火墙）已开放上述端口</li>
              <li>如果您使用云服务，请检查云平台的安全组/防火墙规则配置</li>
              <li>部分云服务商可能默认限制25端口，请联系客服开启或申请解封</li>
            </ul>
          </div>
        </div>

        <div class="step-actions">
          <el-button @click="prevStep" :disabled="currentStep === 'domain'">
            {{ $t('common.previous') }}
          </el-button>
          <div class="action-spacer"></div>
          <div v-if="currentStep !== 'port'">
            <el-button type="primary" @click="nextStep">
              {{ $t('common.next') }}
            </el-button>
          </div>
          <div v-else>
            <el-button type="primary" @click="startDeployment"
              :disabled="!portsStatus || !portsStatus.allOpen"
            >
              {{ $t('serverDeploy.startDeploy') }}
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <!-- 教程对话框 -->
    <el-dialog
      :title="tutorialTitle"
      :visible.sync="showTutorialDialog"
      width="80%"
      :close-on-click-modal="false"
    >
      <div v-html="tutorialContent"></div>
    </el-dialog>

    <!-- 端口修复建议对话框 -->
    <el-dialog
      :title="portFixTitle"
      :visible.sync="showPortFixDialog"
      width="60%"
      :close-on-click-modal="false"
    >
      <div v-html="portFixContent"></div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'SetupGuide',
  data() {
    return {
      currentStep: 'domain',
      domainToCheck: '',
      checkingDomain: false,
      domainStatus: null,
      serverIp: '',
      checkingPorts: false,
      portsStatus: null,
      showTutorialDialog: false,
      tutorialTitle: '',
      tutorialContent: '',
      showPortFixDialog: false,
      portFixTitle: '',
      portFixContent: ''
    }
  },
  methods: {
    nextStep() {
      const steps = ['domain', 'server', 'dns', 'port']
      const currentIndex = steps.indexOf(this.currentStep)
      if (currentIndex < steps.length - 1) {
        this.currentStep = steps[currentIndex + 1]
      }
    },
    prevStep() {
      const steps = ['domain', 'server', 'dns', 'port']
      const currentIndex = steps.indexOf(this.currentStep)
      if (currentIndex > 0) {
        this.currentStep = steps[currentIndex - 1]
      }
    },
    async checkDomain() {
      if (!this.domainToCheck) {
        this.$message.warning('请输入域名')
        return
      }
      
      this.checkingDomain = true
      try {
        // 实际项目中会调用API检查域名
        // 这里模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        // 模拟检查结果
        const isValid = /^([a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.)+[a-zA-Z]{2,}$/.test(this.domainToCheck)
        
        this.domainStatus = {
          available: isValid,
          message: isValid 
            ? '域名格式有效，请确保您拥有该域名的所有权' 
            : '请输入有效的域名格式（例如：example.com）'
        }
      } catch (error) {
        console.error('域名检查失败:', error)
        this.$message.error('域名检查失败，请重试')
      } finally {
        this.checkingDomain = false
      }
    },
    async checkPorts() {
      if (!this.serverIp) {
        this.$message.warning('请输入服务器IP地址')
        return
      }
      
      this.checkingPorts = true
      try {
        // 实际项目中会调用API检查端口
        // 这里模拟API调用
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // 模拟端口检查结果
        const ports = {
          smtp: Math.random() > 0.2,  // 80%概率开放
          smtps: Math.random() > 0.1, // 90%概率开放
          submission: Math.random() > 0.1,
          pop3: Math.random() > 0.1,
          pop3s: Math.random() > 0.1,
          imap: Math.random() > 0.1,
          imaps: Math.random() > 0.1
        }
        
        const allOpen = Object.values(ports).every(port => port)
        
        this.portsStatus = {
          ports: ports,
          allOpen: allOpen
        }
      } catch (error) {
        console.error('端口检查失败:', error)
        this.$message.error('端口检查失败，请重试')
      } finally {
        this.checkingPorts = false
      }
    },
    showTutorial(provider) {
      const tutorials = {
        alicloud: {
          title: '阿里云DNS配置教程',
          content: `
            <div class="tutorial-content">
              <h3>阿里云DNS配置步骤</h3>
              <ol>
                <li>登录阿里云控制台，进入「云解析DNS」服务</li>
                <li>找到您的域名，点击「解析设置」</li>
                <li>点击「添加记录」，开始配置DNS记录：</li>
                </ol>
                <p>**配置MX记录：**</p>
                <ul>
                  <li>记录类型：选择「MX」</li>
                  <li>主机记录：填写「@」或留空（代表主域名）</li>
                  <li>记录值：填写您的邮件服务器地址，如 mail.example.com</li>
                  <li>优先级：填写「10」（数值越小优先级越高）</li>
                  <li>TTL：保持默认值即可</li>
                </ul>
                <p>**配置SPF记录：**</p>
                <ul>
                  <li>记录类型：选择「TXT」</li>
                  <li>主机记录：填写「@」或留空（代表主域名）</li>
                  <li>记录值：填写 SPF 记录值，如 v=spf1 ip4:您的服务器IP ~all</li>
                  <li>TTL：保持默认值即可</li>
                </ul>
                <p>**配置DMARC记录：**</p>
                <ul>
                  <li>记录类型：选择「TXT」</li>
                  <li>主机记录：填写「_dmarc」</li>
                  <li>记录值：填写 DMARC 记录值，如 p=none; rua=mailto:dmarc-reports@example.com</li>
                  <li>TTL：保持默认值即可</li>
                </ul>
                <p>配置完成后，点击「确认」保存所有记录。DNS记录生效时间通常为5-30分钟。</p>
              </div>
          `
        },
        tencent: {
          title: '腾讯云DNS配置教程',
          content: `
            <div class="tutorial-content">
              <h3>腾讯云DNS配置步骤</h3>
              </!-- 腾讯云教程内容类似阿里云 -->
              </p>
            </div>
          `
        },
        huawei: {
          title: '华为云DNS配置教程',
          content: `
            <div class="tutorial-content">
              <h3>华为云DNS配置步骤</h3>
              </!-- 华为云教程内容类似阿里云 -->
              </p>
            </div>
          `
        },
        godaddy: {
          title: 'GoDaddy DNS配置教程',
          content: `
            <div class="tutorial-content">
              <h3>GoDaddy DNS配置步骤</h3>
              </!-- GoDaddy教程内容类似阿里云 -->
              </p>
            </div>
          `
        }
      }
      
      const tutorial = tutorials[provider] || tutorials.alicloud
      this.tutorialTitle = tutorial.title
      this.tutorialContent = tutorial.content
      this.showTutorialDialog = true
    },
    showPortFix(portType) {
      const portFixes = {
        smtp: {
          title: '修复SMTP端口(25)问题',
          content: `
            <div class="port-fix-content">
              <h3>如何修复SMTP端口(25)未开放问题：</h3>
              <ol>
                <li>检查服务器防火墙配置：
                  <ul>
                    <li>对于CentOS/RHEL：
                      <code>
sudo firewall-cmd --permanent --add-port=25/tcp
sudo firewall-cmd --reload
                      </code>
                    </li>
                    <li>对于Ubuntu/Debian：
                      <code>
sudo ufw allow 25/tcp
                      </code>
                    </li>
                    <li>对于Windows Server：通过「Windows Defender 防火墙」添加入站规则
                    </li>
                  </ul>
                </li>
                <li>检查云服务提供商的安全组设置，确保25端口已开放
                </li>
                <li>注意：很多云服务提供商默认限制25端口，您可能需要：
                  <ul>
                    <li>在云平台控制台申请解封25端口
                    </li>
                    <li>联系云服务提供商客服申请开放SMTP功能
                    </li>
                  </ul>
                </li>
              </ol>
            </div>
          `
        }
      }
      
      // 默认的端口修复建议
      const defaultFix = {
        title: `修复端口问题`,
        content: `
          <div class="port-fix-content">
            <h3>如何修复端口未开放问题：</h3>
            <ol>
              <li>检查服务器防火墙配置：
                <ul>
                  <li>对于Linux系统，使用相应的防火墙管理命令开放端口
                  </li>
                  <li>对于Windows系统，通过防火墙控制面板添加入站规则
                  </li>
                </ul>
              </li>
              <li>检查云服务提供商的安全组/网络ACL配置
              </li>
            </ol>
          </div>
        `
      }
      
      const portFix = portFixes[portType] || defaultFix
      this.portFixTitle = portFix.title
      this.portFixContent = portFix.content
      this.showPortFixDialog = true
    },
    startDeployment() {
      // 跳转到部署页面
      this.$router.push('/setup/deploy')
    }
  }
}
</script>

<style scoped>
.setup-guide-container {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding: 2rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  gap: 2rem;
}

.setup-sidebar {
  flex: 0 0 280px;
}

.setup-steps {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  padding: 1rem;
}

.step-item {
  display: flex;
  align-items: center;
  padding: 1rem;
  margin-bottom: 0.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.step-item:hover {
  background-color: #f0f2f5;
}

.step-item.active {
  background-color: #e6f7ff;
  border-color: #667eea;
}

.step-number {
  background-color: #d9d9d9;
  color: #333;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  font-weight: 600;
  font-size: 0.85rem;
  transition: all 0.3s ease;
}

.step-item.active .step-number {
  background-color: #667eea;
  color: white;
}

.step-text {
  font-size: 1rem;
  font-weight: 500;
  color: #333;
}

.setup-content {
  flex: 1;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  padding: 2rem;
}

.step-content h2 {
  font-size: 1.8rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  border-bottom: 2px solid #e6f7ff;
  padding-bottom: 0.5rem;
}

.step-description {
  color: #636e72;
  margin-bottom: 2rem;
  line-height: 1.6;
}

/* 域名检查样式 */
.domain-checker {
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
}

.domain-status {
  padding: 1rem;
  border-radius: 6px;
  margin-bottom: 2rem;
  display: flex;
  align-items: flex-start;
}

.status-available {
  background-color: #f6ffed;
  border: 1px solid #b7eb8f;
}

.status-unavailable {
  background-color: #fff2f0;
  border: 1px solid #ffccc7;
}

.status-icon {
  margin-right: 0.5rem;
  font-size: 1.2rem;
}

.status-icon .success {
  color: #52c41a;
}

.status-icon .error {
  color: #ff4d4f;
}

.status-text {
  font-weight: 500;
  flex: 1;
}

.status-message {
  color: #666;
  margin-top: 0.5rem;
  font-size: 0.9rem;
}

.domain-tips {
  background-color: #f0f2f5;
  padding: 1rem;
  border-radius: 6px;
}

.domain-tips h4 {
  margin-top: 0;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.domain-tips ul {
  margin: 0;
  padding-left: 1.5rem;
  color: #636e72;
}

.domain-tips li {
  margin-bottom: 0.5rem;
}

/* 服务器推荐样式 */
.server-recommendations {
  margin-bottom: 2rem;
}

.recommendation-item {
  display: flex;
  align-items: flex-start;
  padding: 1rem;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  margin-bottom: 1rem;
  background-color: #fafafa;
}

.recommendation-icon {
  color: #667eea;
  margin-right: 1rem;
  font-size: 1.5rem;
  flex-shrink: 0;
  margin-top: 0.25rem;
}

.recommendation-content h4 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.recommendation-content p {
  margin: 0;
  color: #636e72;
  font-size: 0.9rem;
}

.server-providers h4,
.ssh-info h4 {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 1rem;
}

.providers-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
}

.provider-item {
  background-color: #f0f2f5;
  padding: 0.75rem 1.5rem;
  border-radius: 20px;
  font-size: 0.9rem;
  color: #666;
}

.ssh-info ul {
  padding-left: 1.5rem;
  color: #636e72;
}

.ssh-info li {
  margin-bottom: 0.75rem;
}

/* DNS记录样式 */
.dns-records {
  margin-bottom: 2rem;
}

.dns-record-item {
  margin-bottom: 2rem;
  padding: 1.5rem;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
}

.dns-record-item h4 {
  margin-top: 0;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
}

.record-description {
  color: #636e72;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.record-example {
  background-color: #fafafa;
  padding: 1rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

.record-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 0.5rem;
  font-size: 0.85rem;
}

.record-table td {
  padding: 0.5rem;
  border: 1px solid #e8e8e8;
}

.tutorials-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.tutorial-item a {
  display: block;
  padding: 1rem;
  background-color: #f0f2f5;
  border-radius: 6px;
  text-decoration: none;
  color: #667eea;
  transition: all 0.3s;
  text-align: center;
}

.tutorial-item a:hover {
  background-color: #e6f7ff;
  color: #764ba2;
}

/* 端口检查样式 */
.port-checker {
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
}

.checking-status {
  padding: 2rem;
  text-align: center;
}

.port-list {
  margin-bottom: 1.5rem;
}

.port-item {
  display: flex;
  align-items: center;
  padding: 1rem;
  border-radius: 6px;
  margin-bottom: 0.5rem;
}

.port-open {
  background-color: #f6ffed;
  border: 1px solid #b7eb8f;
}

.port-closed {
  background-color: #fff2f0;
  border: 1px solid #ffccc7;
}

.port-icon {
  margin-right: 1rem;
  font-size: 1.2rem;
}

.port-icon .success {
  color: #52c41a;
}

.port-icon .error {
  color: #ff4d4f;
}

.port-info {
  flex: 1;
}

.port-name {
  font-weight: 500;
  color: #2c3e50;
}

.port-status {
  font-size: 0.9rem;
  color: #666;
}

.port-fix a {
  color: #667eea;
  text-decoration: none;
  font-size: 0.9rem;
}

.port-fix a:hover {
  text-decoration: underline;
}

.check-summary {
  padding: 1rem;
  border-radius: 6px;
  display: flex;
  align-items: center;
}

.summary-success {
  background-color: #f6ffed;
  border: 1px solid #b7eb8f;
}

.summary-warning {
  background-color: #fffbe6;
  border: 1px solid #ffe58f;
}

.summary-icon {
  margin-right: 1rem;
  font-size: 1.5rem;
}

.summary-icon .success {
  color: #52c41a;
}

.summary-icon .warning {
  color: #faad14;
}

.summary-text {
  font-weight: 500;
}

.firewall-tips {
  margin-top: 2rem;
  background-color: #f0f2f5;
  padding: 1rem;
  border-radius: 6px;
}

.firewall-tips h4 {
  margin-top: 0;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.firewall-tips ul {
  margin: 0;
  padding-left: 1.5rem;
  color: #636e72;
}

.firewall-tips li {
  margin-bottom: 0.5rem;
}

/* 步骤操作按钮 */
.step-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e8e8e8;
}

.action-spacer {
  flex: 1;
}

/* 教程对话框样式 */
.tutorial-content h3 {
  margin-top: 0;
  color: #2c3e50;
}

.tutorial-content ol,
.tutorial-content ul {
  padding-left: 1.5rem;
}

.tutorial-content li {
  margin-bottom: 0.75rem;
  line-height: 1.6;
}

.tutorial-content code {
  background-color: #f6f8fa;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 0.9em;
  display: block;
  padding: 1rem;
  white-space: pre-wrap;
  margin: 0.5rem 0;
  overflow-x: auto;
}

.port-fix-content h3 {
  margin-top: 0;
  color: #2c3e50;
}

.port-fix-content ol,
.port-fix-content ul {
  padding-left: 1.5rem;
}

.port-fix-content li {
  margin-bottom: 0.75rem;
  line-height: 1.6;
}

.port-fix-content code {
  background-color: #f6f8fa;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 0.9em;
  display: block;
  padding: 1rem;
  white-space: pre-wrap;
  margin: 0.5rem 0;
  overflow-x: auto;
}

/* 响应式设计 */
@media (max-width: 968px) {
  .container {
    flex-direction: column;
  }
  
  .setup-sidebar {
    flex: none;
  }
  
  .setup-steps {
    display: flex;
    overflow-x: auto;
    padding-bottom: 1rem;
  }
  
  .step-item {
    flex-shrink: 0;
    margin-right: 0.5rem;
    margin-bottom: 0;
  }
  
  .providers-list {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
  
  .tutorials-list {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
}

@media (max-width: 640px) {
  .setup-content {
    padding: 1.5rem;
  }
  
  .domain-checker,
  .port-checker {
    flex-direction: column;
    align-items: stretch;
  }
  
  .domain-checker .el-input,
  .port-checker .el-input {
    width: 100% !important;
    margin-right: 0 !important;
    margin-bottom: 1rem;
  }
  
  .step-content h2 {
    font-size: 1.5rem;
  }
  
  .step-actions {
    flex-direction: column;
    align-items: stretch;
  }
  
  .action-spacer {
    display: none;
  }
  
  .step-actions .el-button {
    margin-bottom: 1rem;
  }
}
</style>