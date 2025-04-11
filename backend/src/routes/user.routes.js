const express = require('express');
const router = express.Router();
const { validate } = require('../middleware/validation.middleware');
const { userController } = require('../controllers/user.controller');
const { userValidation } = require('../validations/user.validation');

/**
 * @route   GET /api/user/profile
 * @desc    Get user profile
 * @access  Private
 */
router.get('/profile', userController.getProfile);

/**
 * @route   PUT /api/user/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put('/profile', 
  validate(userValidation.updateProfileSchema),
  userController.updateProfile
);

/**
 * @route   GET /api/user/settings
 * @desc    Get user settings
 * @access  Private
 */
router.get('/settings', userController.getSettings);

/**
 * @route   PUT /api/user/settings
 * @desc    Update user settings
 * @access  Private
 */
router.put('/settings', 
  validate(userValidation.updateSettingsSchema),
  userController.updateSettings
);

module.exports = router;