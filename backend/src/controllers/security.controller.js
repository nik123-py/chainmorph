const Contract = require('../models/contract.model');
const SecurityIssue = require('../models/security-issue.model');
const Notification = require('../models/notification.model');
const { ApiError } = require('../middleware/error.middleware');

/**
 * Security controller
 * Handles security analysis and issue management
 */
const securityController = {
  /**
   * Get all security issues for user's contracts
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getAllIssues: async (req, res, next) => {
    try {
      const userId = req.user._id;
      
      // Get all contracts for this user
      const contracts = await Contract.find({ userId }).select('_id');
      const contractIds = contracts.map(contract => contract._id);
      
      // Get all security issues for these contracts
      const issues = await SecurityIssue.find({ contractId: { $in: contractIds } })
        .sort({ severity: 1, createdAt: -1 })
        .populate('contractId', 'name address network');
      
      res.status(200).json({
        success: true,
        data: {
          issues
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Get security issue by ID
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getIssueById: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const issueId = req.params.id;
      
      // Get the issue
      const issue = await SecurityIssue.findById(issueId)
        .populate('contractId', 'name address network userId');
      
      if (!issue) {
        return next(new ApiError('Security issue not found', 404));
      }
      
      // Verify the contract belongs to the user
      if (issue.contractId.userId.toString() !== userId.toString()) {
        return next(new ApiError('Not authorized to access this issue', 403));
      }
      
      res.status(200).json({
        success: true,
        data: {
          issue
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Update security issue status
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  updateIssue: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const issueId = req.params.id;
      const { status, remediation } = req.body;
      
      // Get the issue
      const issue = await SecurityIssue.findById(issueId)
        .populate('contractId', 'userId');
      
      if (!issue) {
        return next(new ApiError('Security issue not found', 404));
      }
      
      // Verify the contract belongs to the user
      if (issue.contractId.userId.toString() !== userId.toString()) {
        return next(new ApiError('Not authorized to update this issue', 403));
      }
      
      // Update the issue
      issue.status = status;
      if (remediation) {
        issue.remediation = remediation;
      }
      
      // If status is resolved, set resolvedAt and resolvedBy
      if (status === 'resolved') {
        issue.resolvedAt = new Date();
        issue.resolvedBy = userId;
      }
      
      await issue.save();
      
      // Create notification for resolved issue
      if (status === 'resolved') {
        await Notification.create({
          userId,
          title: 'Security Issue Resolved',
          message: `The security issue "${issue.title}" has been resolved.`,
          type: 'security',
          severity: 'info',
          relatedContract: issue.contractId._id,
          relatedIssue: issue._id
        });
        
        // Get socket.io instance
        const io = req.app.get('io');
        if (io) {
          io.to(userId.toString()).emit('notification', {
            type: 'security',
            message: `The security issue "${issue.title}" has been resolved.`
          });
        }
      }
      
      res.status(200).json({
        success: true,
        data: {
          issue
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Get security dashboard data
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getSecurityDashboard: async (req, res, next) => {
    try {
      const userId = req.user._id;
      
      // Get all contracts for this user
      const contracts = await Contract.find({ userId }).select('_id name address network securityScore');
      const contractIds = contracts.map(contract => contract._id);
      
      // Get security issues counts by severity
      const criticalCount = await SecurityIssue.countDocuments({ 
        contractId: { $in: contractIds },
        severity: 'critical',
        status: { $ne: 'resolved' }
      });
      
      const highCount = await SecurityIssue.countDocuments({ 
        contractId: { $in: contractIds },
        severity: 'high',
        status: { $ne: 'resolved' }
      });
      
      const mediumCount = await SecurityIssue.countDocuments({ 
        contractId: { $in: contractIds },
        severity: 'medium',
        status: { $ne: 'resolved' }
      });
      
      const lowCount = await SecurityIssue.countDocuments({ 
        contractId: { $in: contractIds },
        severity: 'low',
        status: { $ne: 'resolved' }
      });
      
      // Get recent issues
      const recentIssues = await SecurityIssue.find({ contractId: { $in: contractIds } })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('contractId', 'name');
      
      // Calculate overall security score
      let overallScore = 0;
      if (contracts.length > 0) {
        const totalScore = contracts.reduce((sum, contract) => sum + (contract.securityScore || 0), 0);
        overallScore = Math.round(totalScore / contracts.length);
      }
      
      res.status(200).json({
        success: true,
        data: {
          overallScore,
          issuesByType: {
            critical: criticalCount,
            high: highCount,
            medium: mediumCount,
            low: lowCount,
            total: criticalCount + highCount + mediumCount + lowCount
          },
          contractsCount: contracts.length,
          recentIssues
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Scan all contracts for security issues
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  scanAllContracts: async (req, res, next) => {
    try {
      const userId = req.user._id;
      
      // Get all active contracts for this user
      const contracts = await Contract.find({ 
        userId,
        status: 'active'
      });
      
      if (contracts.length === 0) {
        return res.status(200).json({
          success: true,
          message: 'No active contracts found to scan'
        });
      }
      
      // Update contracts status to analyzing
      await Contract.updateMany(
        { _id: { $in: contracts.map(c => c._id) } },
        { status: 'analyzing' }
      );
      
      // In a real implementation, this would trigger an asynchronous analysis job
      // For now, we'll simulate it with a simple response
      
      // Get socket.io instance
      const io = req.app.get('io');
      if (io) {
        io.to(userId.toString()).emit('scan_started', {
          contractsCount: contracts.length,
          message: 'Security scan started for all contracts'
        });
      }
      
      res.status(202).json({
        success: true,
        message: 'Security scan started for all contracts',
        data: {
          contractsCount: contracts.length
        }
      });
      
      // In a real implementation, the analysis would be done in a background job
      // and the results would be saved to the database
      // For demo purposes, we'll simulate completing the scan after a delay
      setTimeout(async () => {
        try {
          // Update contracts back to active
          await Contract.updateMany(
            { _id: { $in: contracts.map(c => c._id) } },
            { status: 'active' }
          );
          
          // Emit socket event with scan results
          if (io) {
            io.to(userId.toString()).emit('scan_completed', {
              contractsCount: contracts.length,
              message: 'Security scan completed for all contracts'
            });
          }
          
          // Create notification for scan completion
          await Notification.create({
            userId,
            title: 'Security Scan Completed',
            message: `Security scan completed for ${contracts.length} contracts.`,
            type: 'security',
            severity: 'info'
          });
        } catch (error) {
          console.error('Error in background scan:', error);
        }
      }, 10000); // Simulate 10 second delay for scanning
      
    } catch (error) {
      next(error);
    }
  }
};

module.exports = { securityController };