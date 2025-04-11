const User = require('../models/user.model');
const { ApiError } = require('../middleware/error.middleware');

/**
 * User controller
 * Handles user profile and settings operations
 */
const userController = {
  /**
   * Get user profile
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getProfile: async (req, res, next) => {
    try {
      // User is already attached to req by auth middleware
      const user = req.user;
      
      res.status(200).json({
        success: true,
        data: {
          user: {
            id: user._id,
            address: user.address,
            name: user.name,
            email: user.email,
            bio: user.bio,
            createdAt: user.createdAt,
            lastLogin: user.lastLogin
          }
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Update user profile
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  updateProfile: async (req, res, next) => {
    try {
      const { name, email, bio } = req.body;
      const userId = req.user._id;
      
      // Find and update user
      const updatedUser = await User.findByIdAndUpdate(
        userId,
        { name, email, bio },
        { new: true, runValidators: true }
      ).select('-nonce');
      
      if (!updatedUser) {
        return next(new ApiError('User not found', 404));
      }
      
      res.status(200).json({
        success: true,
        data: {
          user: {
            id: updatedUser._id,
            address: updatedUser.address,
            name: updatedUser.name,
            email: updatedUser.email,
            bio: updatedUser.bio,
            createdAt: updatedUser.createdAt,
            lastLogin: updatedUser.lastLogin
          }
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Get user settings
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getSettings: async (req, res, next) => {
    try {
      // User is already attached to req by auth middleware
      const user = req.user;
      
      res.status(200).json({
        success: true,
        data: {
          settings: user.settings
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Update user settings
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  updateSettings: async (req, res, next) => {
    try {
      const userId = req.user._id;
      
      // Find and update user settings
      const updatedUser = await User.findByIdAndUpdate(
        userId,
        { settings: req.body },
        { new: true, runValidators: true }
      ).select('-nonce');
      
      if (!updatedUser) {
        return next(new ApiError('User not found', 404));
      }
      
      res.status(200).json({
        success: true,
        data: {
          settings: updatedUser.settings
        }
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = { userController };