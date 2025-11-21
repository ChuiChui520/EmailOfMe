const mongoose = require('mongoose');

const emailSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  folder: {
    type: String,
    enum: ['inbox', 'sent', 'drafts', 'trash', 'junk', 'archive', 'custom'],
    default: 'inbox'
  },
  customFolder: String,
  from: {
    email: String,
    name: String
  },
  to: [
    {
      email: String,
      name: String
    }
  ],
  cc: [
    {
      email: String,
      name: String
    }
  ],
  bcc: [
    {
      email: String,
      name: String
    }
  ],
  subject: String,
  textBody: String,
  htmlBody: String,
  isRead: {
    type: Boolean,
    default: false
  },
  isFlagged: {
    type: Boolean,
    default: false
  },
  size: {
    type: Number,
    default: 0 // bytes
  },
  attachments: [
    {
      filename: String,
      contentType: String,
      size: Number,
      path: String,
      contentId: String
    }
  ],
  headers: {
    type: Map,
    of: String
  },
  messageId: String,
  references: [String],
  inReplyTo: String,
  spamScore: Number,
  isSpam: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  receivedAt: Date,
  sentAt: Date
});

// 索引优化
emailSchema.index({ userId: 1 });
emailSchema.index({ userId: 1, folder: 1 });
emailSchema.index({ userId: 1, isRead: 1 });
emailSchema.index({ userId: 1, 'from.email': 1 });
emailSchema.index({ userId: 1, subject: 1 });
emailSchema.index({ 'to.email': 1 });
emailSchema.index({ messageId: 1 });

module.exports = mongoose.model('Email', emailSchema);