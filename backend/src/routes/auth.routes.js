const express = require('express');
const router = express.Router();
const { validate } = require('../middleware/validation.middleware');
const { authController } = require('../controllers/auth.controller');
const { authValidation } = require('../validations/auth.validation');

/**
 * @route   POST /api/auth/nonce
 * @desc    Get a nonce for wallet signature
 * @access  Public
 */
router.post('/nonce', 
  validate(authValidation.nonceSchema),
  authController.getNonce
);

/**
 * @route   POST /api/auth/connect-wallet
 * @desc    Connect wallet and authenticate
 * @access  Public
 */
router.post('/connect-wallet', 
  validate(authValidation.connectWalletSchema),
  authController.connectWallet
);

/**
 * @route   POST /api/auth/verify
 * @desc    Verify JWT token
 * @access  Public
 */
router.post('/verify', 
  authController.verifyToken
);

/**
 * @route   POST /api/auth/logout
 * @desc    Logout and invalidate token
 * @access  Private
 */
router.post('/logout', 
  authController.logout
);

module.exports = router;