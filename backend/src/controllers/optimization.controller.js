const Contract = require('../models/contract.model');
const Optimization = require('../models/optimization.model');
const Notification = require('../models/notification.model');
const { ApiError } = require('../middleware/error.middleware');

/**
 * Optimization controller
 * Handles optimization suggestions and AI-powered improvements
 */
const optimizationController = {
  /**
   * Get all optimization suggestions for user's contracts
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getAllOptimizations: async (req, res, next) => {
    try {
      const userId = req.user._id;
      
      // Get all contracts for this user
      const contracts = await Contract.find({ userId }).select('_id');
      const contractIds = contracts.map(contract => contract._id);
      
      // Get all optimizations for these contracts
      const optimizations = await Optimization.find({ contractId: { $in: contractIds } })
        .sort({ impact: 1, createdAt: -1 })
        .populate('contractId', 'name address network');
      
      res.status(200).json({
        success: true,
        data: {
          optimizations
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Get optimization by ID
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getOptimizationById: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const optimizationId = req.params.id;
      
      // Get the optimization
      const optimization = await Optimization.findById(optimizationId)
        .populate('contractId', 'name address network userId');
      
      if (!optimization) {
        return next(new ApiError('Optimization not found', 404));
      }
      
      // Verify the contract belongs to the user
      if (optimization.contractId.userId.toString() !== userId.toString()) {
        return next(new ApiError('Not authorized to access this optimization', 403));
      }
      
      res.status(200).json({
        success: true,
        data: {
          optimization
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Update optimization status
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  updateOptimization: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const optimizationId = req.params.id;
      const { status } = req.body;
      
      // Get the optimization
      const optimization = await Optimization.findById(optimizationId)
        .populate('contractId', 'userId');
      
      if (!optimization) {
        return next(new ApiError('Optimization not found', 404));
      }
      
      // Verify the contract belongs to the user
      if (optimization.contractId.userId.toString() !== userId.toString()) {
        return next(new ApiError('Not authorized to update this optimization', 403));
      }
      
      // Update the optimization
      optimization.status = status;
      
      // If status is implemented, set implementedAt and implementedBy
      if (status === 'implemented') {
        optimization.implementedAt = new Date();
        optimization.implementedBy = userId;
      }
      
      await optimization.save();
      
      // Create notification for implemented optimization
      if (status === 'implemented') {
        await Notification.create({
          userId,
          title: 'Optimization Implemented',
          message: `The optimization "${optimization.title}" has been implemented.`,
          type: 'optimization',
          severity: 'info',
          relatedContract: optimization.contractId._id,
          relatedOptimization: optimization._id
        });
        
        // Get socket.io instance
        const io = req.app.get('io');
        if (io) {
          io.to(userId.toString()).emit('notification', {
            type: 'optimization',
            message: `The optimization "${optimization.title}" has been implemented.`
          });
        }
      }
      
      res.status(200).json({
        success: true,
        data: {
          optimization
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Generate optimization suggestions for a contract
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  generateOptimizations: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const { contractId } = req.body;
      
      // Verify contract belongs to user
      const contract = await Contract.findOne({ _id: contractId, userId });
      
      if (!contract) {
        return next(new ApiError('Contract not found', 404));
      }
      
      // In a real implementation, this would trigger an AI-powered analysis
      // For now, we'll simulate it with a simple response
      
      // Get socket.io instance
      const io = req.app.get('io');
      if (io) {
        io.to(userId.toString()).emit('optimization_started', {
          contractId: contract._id,
          message: 'Optimization generation started'
        });
      }
      
      res.status(202).json({
        success: true,
        message: 'Optimization generation started',
        data: {
          contractId: contract._id
        }
      });
      
      // In a real implementation, the AI would analyze the contract and generate optimizations
      // For demo purposes, we'll simulate some optimization suggestions after a delay
      setTimeout(async () => {
        try {
          // Simulate generating optimizations
          const optimizations = [
            {
              contractId: contract._id,
              title: 'Gas Optimization: Use uint256 Instead of uint8',
              description: 'Using uint256 is more gas efficient than uint8 for state variables due to EVM word size.',
              type: 'gas-optimization',
              impact: 'medium',
              originalCode: 'uint8 public counter;',
              optimizedCode: 'uint256 public counter;',
              lineNumbers: { start: 15, end: 15 },
              gasSavings: 5000,
              aiModel: 'gpt-4',
              aiConfidence: 95
            },
            {
              contractId: contract._id,
              title: 'Gas Optimization: Cache Array Length in For Loops',
              description: 'Caching the array length instead of reading it in each iteration saves gas.',
              type: 'gas-optimization',
              impact: 'high',
              originalCode: 'for (uint i = 0; i < array.length; i++) { ... }',
              optimizedCode: 'uint length = array.length;\nfor (uint i = 0; i < length; i++) { ... }',
              lineNumbers: { start: 42, end: 44 },
              gasSavings: 12000,
              aiModel: 'gpt-4',
              aiConfidence: 98
            },
            {
              contractId: contract._id,
              title: 'Security Enhancement: Use SafeMath for Arithmetic',
              description: 'Implementing SafeMath library prevents integer overflow/underflow vulnerabilities.',
              type: 'security-enhancement',
              impact: 'high',
              originalCode: 'uint256 result = a + b;',
              optimizedCode: 'uint256 result = a.add(b);',
              lineNumbers: { start: 78, end: 78 },
              aiModel: 'gpt-4',
              aiConfidence: 99
            }
          ];
          
          // Save optimizations to database
          const savedOptimizations = await Optimization.insertMany(optimizations);
          
          // Update contract with optimizations
          contract.analysis = contract.analysis || {};
          contract.analysis.optimizations = [
            ...(contract.analysis.optimizations || []),
            ...savedOptimizations.map(opt => opt._id)
          ];
          await contract.save();
          
          // Create notification for optimization suggestions
          await Notification.create({
            userId,
            title: 'Optimization Suggestions Available',
            message: `${savedOptimizations.length} optimization suggestions generated for your contract ${contract.name}.`,
            type: 'optimization',
            severity: 'info',
            relatedContract: contract._id
          });
          
          // Emit socket event with optimization results
          if (io) {
            io.to(userId.toString()).emit('optimization_completed', {
              contractId: contract._id,
              optimizationsCount: savedOptimizations.length
            });
          }
        } catch (error) {
          console.error('Error in background optimization:', error);
        }
      }, 5000); // Simulate 5 second delay for generation
      
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Get optimization dashboard data
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getOptimizationDashboard: async (req, res, next) => {
    try {
      const userId = req.user._id;
      
      // Get all contracts for this user
      const contracts = await Contract.find({ userId }).select('_id name address network');
      const contractIds = contracts.map(contract => contract._id);
      
      // Get optimization counts by type
      const gasOptimizationCount = await Optimization.countDocuments({ 
        contractId: { $in: contractIds },
        type: 'gas-optimization'
      });
      
      const securityEnhancementCount = await Optimization.countDocuments({ 
        contractId: { $in: contractIds },
        type: 'security-enhancement'
      });
      
      const codeQualityCount = await Optimization.countDocuments({ 
        contractId: { $in: contractIds },
        type: 'code-quality'
      });
      
      const featureAdditionCount = await Optimization.countDocuments({ 
        contractId: { $in: contractIds },
        type: 'feature-addition'
      });
      
      const complianceCount = await Optimization.countDocuments({ 
        contractId: { $in: contractIds },
        type: 'compliance'
      });
      
      const otherCount = await Optimization.countDocuments({ 
        contractId: { $in: contractIds },
        type: 'other'
      });
      
      // Get counts by status
      const pendingCount = await Optimization.countDocuments({ 
        contractId: { $in: contractIds },
        status: 'pending'
      });
      
      const approvedCount = await Optimization.countDocuments({ 
        contractId: { $in: contractIds },
        status: 'approved'
      });
      
      const implementedCount = await Optimization.countDocuments({ 
        contractId: { $in: contractIds },
        status: 'implemented'
      });
      
      const rejectedCount = await Optimization.countDocuments({ 
        contractId: { $in: contractIds },
        status: 'rejected'
      });
      
      // Get recent optimizations
      const recentOptimizations = await Optimization.find({ contractId: { $in: contractIds } })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('contractId', 'name');
      
      // Calculate total gas savings
      const totalGasSavings = await Optimization.aggregate([
        { $match: { contractId: { $in: contractIds } } },
        { $group: { _id: null, total: { $sum: '$gasSavings' } } }
      ]);
      
      const gasSavings = totalGasSavings.length > 0 ? totalGasSavings[0].total : 0;
      
      res.status(200).json({
        success: true,
        data: {
          optimizationsByType: {
            gasOptimization: gasOptimizationCount,
            securityEnhancement: securityEnhancementCount,
            codeQuality: codeQualityCount,
            featureAddition: featureAdditionCount,
            compliance: complianceCount,
            other: otherCount,
            total: gasOptimizationCount + securityEnhancementCount + codeQualityCount + 
                   featureAdditionCount + complianceCount + otherCount
          },
          optimizationsByStatus: {
            pending: pendingCount,
            approved: approvedCount,
            implemented: implementedCount,
            rejected: rejectedCount
          },
          contractsCount: contracts.length,
          gasSavings,
          recentOptimizations
        }
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = { optimizationController };