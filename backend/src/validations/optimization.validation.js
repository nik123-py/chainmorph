const Joi = require('joi');
const mongoose = require('mongoose');

// Validation schemas for optimization routes
const optimizationValidation = {
  // Schema for updating an optimization
  updateOptimizationSchema: Joi.object({
    status: Joi.string()
      .required()
      .valid('pending', 'approved', 'rejected', 'implemented')
      .message('Please provide a valid status')
  }),

  // Schema for generating optimizations
  generateOptimizationsSchema: Joi.object({
    contractId: Joi.string()
      .required()
      .custom((value, helpers) => {
        if (!mongoose.Types.ObjectId.isValid(value)) {
          return helpers.error('any.invalid');
        }
        return value;
      }, 'MongoDB ObjectId validation')
      .message('Please provide a valid contract ID')
  })
};

module.exports = { optimizationValidation };