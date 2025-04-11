const mongoose = require('mongoose');

const userSettingsSchema = new mongoose.Schema({
  theme: {
    type: String,
    enum: ['light', 'dark', 'system'],
    default: 'system'
  },
  defaultNetwork: {
    type: String,
    enum: ['ethereum', 'polygon', 'arbitrum', 'optimism', 'bsc'],
    default: 'ethereum'
  },
  gasPrice: {
    type: String,
    enum: ['low', 'medium', 'high', 'custom'],
    default: 'medium'
  },
  zkProofLevel: {
    type: String,
    enum: ['none', 'basic', 'advanced'],
    default: 'none'
  },
  aiModelVersion: {
    type: String,
    default: 'gpt-4'
  },
  notifications: {
    securityIssues: {
      type: Boolean,
      default: true
    },
    optimizations: {
      type: Boolean,
      default: true
    },
    deployments: {
      type: Boolean,
      default: true
    }
  },
  autoApproveMinorOptimizations: {
    type: Boolean,
    default: false
  }
});

const userSchema = new mongoose.Schema({
  address: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  name: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    sparse: true
  },
  bio: {
    type: String,
    trim: true
  },
  nonce: {
    type: String,
    required: true
  },
  settings: {
    type: userSettingsSchema,
    default: () => ({})
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Generate a random nonce for wallet signature verification
userSchema.statics.generateNonce = function() {
  return Math.floor(Math.random() * 1000000).toString();
};

const User = mongoose.model('User', userSchema);

module.exports = User;