const jwt = require('jsonwebtoken');
const ethers = require('ethers');
const User = require('../models/user.model');
const { ApiError } = require('../middleware/error.middleware');

/**
 * Authentication controller
 * Handles wallet-based authentication using Ethereum signatures
 */
const authController = {
  /**
   * Get a nonce for wallet signature
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getNonce: async (req, res, next) => {
    try {
      const { address } = req.body;
      
      // Find or create user
      let user = await User.findOne({ address });
      
      if (!user) {
        // Create new user with a random nonce
        user = await User.create({
          address,
          nonce: User.generateNonce()
        });
      } else {
        // Update nonce for existing user
        user.nonce = User.generateNonce();
        await user.save();
      }
      
      res.status(200).json({
        success: true,
        data: {
          nonce: user.nonce
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Connect wallet and authenticate
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  connectWallet: async (req, res, next) => {
    try {
      const { address, signature } = req.body;
      
      // Find user by address
      const user = await User.findOne({ address });
      
      if (!user) {
        return next(new ApiError('User not found', 404));
      }
      
      // Create message for signature verification
      const message = `ChainMorph Authentication\nNonce: ${user.nonce}`;
      
      // Verify signature
      const recoveredAddress = ethers.verifyMessage(message, signature);
      
      if (recoveredAddress.toLowerCase() !== address.toLowerCase()) {
        return next(new ApiError('Invalid signature', 401));
      }
      
      // Generate new nonce for next login
      user.nonce = User.generateNonce();
      user.lastLogin = Date.now();
      await user.save();
      
      // Generate JWT token
      const token = jwt.sign(
        { id: user._id, address: user.address },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );
      
      res.status(200).json({
        success: true,
        data: {
          token,
          user: {
            id: user._id,
            address: user.address,
            name: user.name,
            email: user.email,
            settings: user.settings
          }
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Verify JWT token
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  verifyToken: async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(new ApiError('No token provided', 401));
      }
      
      const token = authHeader.split(' ')[1];
      
      if (!token) {
        return next(new ApiError('No token provided', 401));
      }
      
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Find user by id
      const user = await User.findById(decoded.id).select('-nonce');
      
      if (!user) {
        return next(new ApiError('User not found', 404));
      }
      
      res.status(200).json({
        success: true,
        data: {
          user: {
            id: user._id,
            address: user.address,
            name: user.name,
            email: user.email,
            settings: user.settings
          }
        }
      });
    } catch (error) {
      if (error.name === 'JsonWebTokenError') {
        return next(new ApiError('Invalid token', 401));
      }
      
      if (error.name === 'TokenExpiredError') {
        return next(new ApiError('Token expired', 401));
      }
      
      next(error);
    }
  },
  
  /**
   * Logout and invalidate token
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  logout: async (req, res, next) => {
    try {
      // Note: JWT tokens are stateless, so we can't invalidate them server-side
      // Client should remove the token from storage
      
      res.status(200).json({
        success: true,
        message: 'Logged out successfully'
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = { authController };