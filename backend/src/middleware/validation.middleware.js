const Joi = require('joi');
const { ApiError } = require('./error.middleware');

/**
 * Middleware factory for request validation
 * @param {Object} schema - Joi validation schema
 * @param {String} property - Request property to validate (body, params, query)
 * @returns {Function} Express middleware function
 */
const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true
    });
    
    if (!error) {
      return next();
    }
    
    const errorMessage = error.details
      .map(detail => detail.message)
      .join(', ');
    
    next(new ApiError(errorMessage, 400));
  };
};

module.exports = { validate };