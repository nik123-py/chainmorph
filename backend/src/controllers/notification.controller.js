const Notification = require('../models/notification.model');
const { ApiError } = require('../middleware/error.middleware');

/**
 * Notification controller
 * Handles user notification operations
 */
const notificationController = {
  /**
   * Get all notifications for user
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getUserNotifications: async (req, res, next) => {
    try {
      const userId = req.user._id;
      
      // Get notifications with pagination
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 20;
      const skip = (page - 1) * limit;
      
      const notifications = await Notification.find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('relatedContract', 'name')
        .populate('relatedIssue', 'title')
        .populate('relatedOptimization', 'title');
      
      const total = await Notification.countDocuments({ userId });
      
      res.status(200).json({
        success: true,
        data: {
          notifications,
          pagination: {
            total,
            page,
            limit,
            pages: Math.ceil(total / limit)
          }
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Get unread notifications count
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getUnreadCount: async (req, res, next) => {
    try {
      const userId = req.user._id;
      
      const count = await Notification.countDocuments({ 
        userId,
        read: false
      });
      
      res.status(200).json({
        success: true,
        data: {
          count
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Mark notification as read
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  markAsRead: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const notificationId = req.params.id;
      
      const notification = await Notification.findOneAndUpdate(
        { _id: notificationId, userId },
        { read: true },
        { new: true }
      );
      
      if (!notification) {
        return next(new ApiError('Notification not found', 404));
      }
      
      res.status(200).json({
        success: true,
        data: {
          notification
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Mark all notifications as read
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  markAllAsRead: async (req, res, next) => {
    try {
      const userId = req.user._id;
      
      const result = await Notification.updateMany(
        { userId, read: false },
        { read: true }
      );
      
      res.status(200).json({
        success: true,
        data: {
          count: result.nModified || result.modifiedCount
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Delete notification
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  deleteNotification: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const notificationId = req.params.id;
      
      const notification = await Notification.findOneAndDelete({
        _id: notificationId,
        userId
      });
      
      if (!notification) {
        return next(new ApiError('Notification not found', 404));
      }
      
      res.status(200).json({
        success: true,
        message: 'Notification deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = { notificationController };