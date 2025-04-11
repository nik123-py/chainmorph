const mongoose = require('mongoose');

const optimizationSchema = new mongoose.Schema({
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
  type: {
    type: String,
    enum: [
      'gas-optimization',
      'security-enhancement',
      'code-quality',
      'feature-addition',
      'compliance',
      'other'
    ],
    required: true
  },
  impact: {
    type: String,
    enum: ['high', 'medium', 'low'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'implemented'],
    default: 'pending'
  },
  originalCode: {
    type: String
  },
  optimizedCode: {
    type: String
  },
  lineNumbers: {
    start: Number,
    end: Number
  },
  gasSavings: {
    type: Number,
    min: 0
  },
  generatedAt: {
    type: Date,
    default: Date.now
  },
  implementedAt: {
    type: Date
  },
  implementedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  aiModel: {
    type: String,
    default: 'gpt-4'
  },
  aiConfidence: {
    type: Number,
    min: 0,
    max: 100
  }
}, {
  timestamps: true
});

// Index for faster queries
optimizationSchema.index({ contractId: 1 });
optimizationSchema.index({ status: 1 });
optimizationSchema.index({ type: 1 });

const Optimization = mongoose.model('Optimization', optimizationSchema);

module.exports = Optimization;