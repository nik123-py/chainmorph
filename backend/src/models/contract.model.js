const mongoose = require('mongoose');

const contractSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  network: {
    type: String,
    required: true,
    enum: ['ethereum', 'polygon', 'arbitrum', 'optimism', 'bsc'],
    default: 'ethereum'
  },
  description: {
    type: String,
    trim: true
  },
  abi: {
    type: mongoose.Schema.Types.Mixed
  },
  sourceCode: {
    type: String
  },
  bytecode: {
    type: String
  },
  deployedAt: {
    type: Date
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'deprecated', 'analyzing'],
    default: 'active'
  },
  securityScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  analysis: {
    lastAnalyzed: {
      type: Date
    },
    nextScheduled: {
      type: Date
    },
    issues: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SecurityIssue'
    }],
    optimizations: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Optimization'
    }]
  }
}, {
  timestamps: true
});

// Index for faster queries
contractSchema.index({ userId: 1 });
contractSchema.index({ address: 1, network: 1 }, { unique: true });

const Contract = mongoose.model('Contract', contractSchema);

module.exports = Contract;