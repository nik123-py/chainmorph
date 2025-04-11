const Joi = require('joi');

// Validation schemas for user routes
const userValidation = {
  // Schema for updating user profile
  updateProfileSchema: Joi.object({
    name: Joi.string()
      .trim()
      .max(100)
      .allow('', null),
    email: Joi.string()
      .email()
      .trim()
      .lowercase()
      .max(100)
      .allow('', null),
    bio: Joi.string()
      .trim()
      .max(500)
      .allow('', null)
  }),

  // Schema for updating user settings
  updateSettingsSchema: Joi.object({
    theme: Joi.string()
      .valid('light', 'dark', 'system')
      .default('system'),
    defaultNetwork: Joi.string()
      .valid('ethereum', 'polygon', 'arbitrum', 'optimism', 'bsc')
      .default('ethereum'),
    gasPrice: Joi.string()
      .valid('low', 'medium', 'high', 'custom')
      .default('medium'),
    zkProofLevel: Joi.string()
      .valid('none', 'basic', 'advanced')
      .default('none'),
    aiModelVersion: Joi.string()
      .default('gpt-4'),
    notifications: Joi.object({
      securityIssues: Joi.boolean().default(true),
      optimizations: Joi.boolean().default(true),
      deployments: Joi.boolean().default(true)
    }),
    autoApproveMinorOptimizations: Joi.boolean().default(false)
  })
};

module.exports = { userValidation };