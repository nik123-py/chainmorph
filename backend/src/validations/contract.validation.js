const Joi = require('joi');

// Validation schemas for contract routes
const contractValidation = {
  // Schema for adding a new contract
  addContractSchema: Joi.object({
    name: Joi.string()
      .required()
      .trim()
      .max(100)
      .message('Contract name is required and must be less than 100 characters'),
    address: Joi.string()
      .required()
      .trim()
      .pattern(/^0x[a-fA-F0-9]{40}$/)
      .message('Please provide a valid contract address'),
    network: Joi.string()
      .required()
      .valid('ethereum', 'polygon', 'arbitrum', 'optimism', 'bsc')
      .default('ethereum')
      .message('Please provide a valid network'),
    description: Joi.string()
      .trim()
      .max(500)
      .allow('', null),
    abi: Joi.array()
      .items(Joi.object())
      .allow(null),
    sourceCode: Joi.string()
      .allow('', null),
    bytecode: Joi.string()
      .allow('', null)
  }),

  // Schema for updating a contract
  updateContractSchema: Joi.object({
    name: Joi.string()
      .trim()
      .max(100),
    description: Joi.string()
      .trim()
      .max(500)
      .allow('', null),
    status: Joi.string()
      .valid('active', 'inactive', 'deprecated')
  })
};

module.exports = { contractValidation };