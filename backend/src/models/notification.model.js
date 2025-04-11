const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['security', 'optimization', 'contract', 'system'],
    required: true
  },
  severity: {
    type: String,
    enum: ['info', 'warning', 'critical'],
    default: 'info'
  },
  read: {
    type: Boolean,
    default: false
  },
  relatedContract: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contract'
  },
  relatedIssue: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SecurityIssue'
  },
  relatedOptimization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Optimization'
  },
  actionUrl: {
    type: String
  },
  expiresAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Index for faster queries
notificationSchema.index({ userId: 1 });
notificationSchema.index({ read: 1 });
notificationSchema.index({ createdAt: -1 });

const Notification = mongoose.model('Notification', notificationSchema);

module.exports = Notification;