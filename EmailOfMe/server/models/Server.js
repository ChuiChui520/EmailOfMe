const mongoose = require('mongoose');

const serverSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  provider: {
    type: String,
    enum: ['self_hosted', 'aws', 'alicloud', 'tencent_cloud', 'vultr', 'other'],
    default: 'self_hosted'
  },
  ipAddress: {
    type: String,
    required: true,
    match: [/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/, '请输入有效的IP地址']
  },
  sshPort: {
    type: Number,
    default: 22,
    min: 1,
    max: 65535
  },
  sshUsername: {
    type: String,
    required: true
  },
  sshPassword: {
    type: String
  },
  sshKey: {
    type: String
  },
  operatingSystem: {
    type: String,
    enum: ['ubuntu', 'debian', 'centos', 'windows', 'other'],
    required: true
  },
  memory: {
    type: Number, // GB
    required: true
  },
  diskSpace: {
    type: Number, // GB
    required: true
  },
  bandwidth: {
    type: Number // Mbps
  },
  status: {
    type: String,
    enum: ['connecting', 'connected', 'deploying', 'deployed', 'error'],
    default: 'connecting'
  },
  mailServerConfig: {
    postfixVersion: String,
    dovecotVersion: String,
    eximVersion: String,
    roundcubeVersion: String,
    mailDirPath: String,
    maxAttachmentSize: {
      type: Number,
      default: 25 // MB
    }
  },
  serverStats: {
    cpuUsage: Number,
    memoryUsage: Number,
    diskUsage: Number,
    uptime: Number,
    lastChecked: Date
  },
  ports: {
    smtp: { type: Number, default: 25 },
    smtps: { type: Number, default: 465 },
    submission: { type: Number, default: 587 },
    pop3: { type: Number, default: 110 },
    pop3s: { type: Number, default: 995 },
    imap: { type: Number, default: 143 },
    imaps: { type: Number, default: 993 },
    webmail: { type: Number, default: 80/443 }
  },
  deploymentProgress: {
    percentage: { type: Number, default: 0 },
    currentStep: String,
    steps: [
      {
        name: String,
        completed: { type: Boolean, default: false },
        error: String
      }
    ],
    startTime: Date,
    endTime: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  lastConnectionAttempt: Date,
  connectionError: String
});

// 索引优化
serverSchema.index({ userId: 1 });
serverSchema.index({ ipAddress: 1 });

// 更新时间戳中间件
serverSchema.pre('findOneAndUpdate', function(next) {
  this.set({ updatedAt: Date.now() });
  next();
});

module.exports = mongoose.model('Server', serverSchema);