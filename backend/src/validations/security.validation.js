const Joi = require('joi');

// Validation schemas for security routes
const securityValidation = {
  // Schema for updating a security issue
  updateIssueSchema: Joi.object({
    status: Joi.string()
      .required()
      .valid('open', 'in-progress', 'resolved', 'wontfix', 'false-positive')
      .message('Please provide a valid status'),
    remediation: Joi.string()
      .trim()
      .max(1000)
      .allow('', null)
  })
};

module.exports = { securityValidation };