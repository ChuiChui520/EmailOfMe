const mongoose = require('mongoose');

const domainSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/, '请输入有效的域名']
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isPrimary: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['pending', 'verified', 'active', 'error'],
    default: 'pending'
  },
  dnsRecords: {
    mx: {
      host: String,
      priority: Number,
      value: String,
      verified: { type: Boolean, default: false }
    },
    spf: {
      record: String,
      verified: { type: Boolean, default: false }
    },
    dkim: {
      selector: String,
      publicKey: String,
      privateKey: String,
      record: String,
      verified: { type: Boolean, default: false }
    },
    dmarc: {
      record: String,
      verified: { type: Boolean, default: false }
    }
  },
  sslCertificate: {
    cert: String,
    key: String,
    expiresAt: Date,
    autoRenew: { type: Boolean, default: true }
  },
  serverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Server'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  verificationToken: String,
  lastVerificationAttempt: Date
});

// 索引优化
domainSchema.index({ name: 1 });
domainSchema.index({ userId: 1 });

// 更新时间戳中间件
domainSchema.pre('findOneAndUpdate', function(next) {
  this.set({ updatedAt: Date.now() });
  next();
});

// 当设置为主域名时，自动将其他域名的isPrimary设置为false
domainSchema.pre('save', async function(next) {
  if (this.isPrimary) {
    await mongoose.model('Domain').updateMany(
      { userId: this.userId, _id: { $ne: this._id } },
      { $set: { isPrimary: false } }
    );
  }
  next();
});

module.exports = mongoose.model('Domain', domainSchema);