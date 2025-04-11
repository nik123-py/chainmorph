const Joi = require('joi');

// Validation schemas for authentication routes
const authValidation = {
  // Schema for nonce request
  nonceSchema: Joi.object({
    address: Joi.string()
      .required()
      .lowercase()
      .pattern(/^0x[a-fA-F0-9]{40}$/)
      .message('Please provide a valid Ethereum address')
  }),

  // Schema for wallet connection and authentication
  connectWalletSchema: Joi.object({
    address: Joi.string()
      .required()
      .lowercase()
      .pattern(/^0x[a-fA-F0-9]{40}$/)
      .message('Please provide a valid Ethereum address'),
    signature: Joi.string()
      .required()
      .message('Signature is required'),
    network: Joi.string()
      .valid('ethereum', 'polygon', 'arbitrum', 'optimism', 'bsc')
      .default('ethereum')
  })
};

module.exports = { authValidation };