const mongoose = require('mongoose');

const securityIssueSchema = new mongoose.Schema({
  contractId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contract',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  severity: {
    type: String,
    enum: ['critical', 'high', 'medium', 'low', 'informational'],
    required: true
  },
  type: {
    type: String,
    enum: [
      'reentrancy',
      'overflow',
      'underflow',
      'access-control',
      'front-running',
      'timestamp-dependence',
      'dos',
      'gas-limit',
      'unchecked-return',
      'uninitialized-storage',
      'unprotected-selfdestruct',
      'locked-ether',
      'tx-origin',
      'shadowing',
      'hidden-malicious-code',
      'other'
    ],
    required: true
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'resolved', 'wontfix', 'false-positive'],
    default: 'open'
  },
  lineNumber: {
    type: Number
  },
  codeSnippet: {
    type: String
  },
  remediation: {
    type: String
  },
  detectedAt: {
    type: Date,
    default: Date.now
  },
  resolvedAt: {
    type: Date
  },
  resolvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  aiGenerated: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for faster queries
securityIssueSchema.index({ contractId: 1 });
securityIssueSchema.index({ severity: 1 });
securityIssueSchema.index({ status: 1 });

const SecurityIssue = mongoose.model('SecurityIssue', securityIssueSchema);

module.exports = SecurityIssue;