const Contract = require('../models/contract.model');
const SecurityIssue = require('../models/security-issue.model');
const Optimization = require('../models/optimization.model');
const Notification = require('../models/notification.model');
const { ApiError } = require('../middleware/error.middleware');

/**
 * Contract controller
 * Handles smart contract operations and analysis
 */
const contractController = {
  /**
   * Get all contracts for a user
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getUserContracts: async (req, res, next) => {
    try {
      const userId = req.user._id;
      
      const contracts = await Contract.find({ userId })
        .sort({ createdAt: -1 })
        .select('-sourceCode -bytecode -abi');
      
      res.status(200).json({
        success: true,
        data: {
          contracts
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Add a new contract
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  addContract: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const { name, address, network, description, abi, sourceCode, bytecode } = req.body;
      
      // Check if contract already exists for this user
      const existingContract = await Contract.findOne({ 
        address, 
        network,
        userId
      });
      
      if (existingContract) {
        return next(new ApiError('Contract already exists for this address and network', 400));
      }
      
      // Create new contract
      const contract = await Contract.create({
        userId,
        name,
        address,
        network,
        description,
        abi,
        sourceCode,
        bytecode,
        deployedAt: new Date(),
        status: 'active'
      });
      
      // Create notification for new contract
      await Notification.create({
        userId,
        title: 'New Contract Added',
        message: `Your contract ${name} has been added successfully.`,
        type: 'contract',
        severity: 'info',
        relatedContract: contract._id
      });
      
      // Get socket.io instance
      const io = req.app.get('io');
      if (io) {
        io.to(userId.toString()).emit('notification', {
          type: 'contract',
          message: `Your contract ${name} has been added successfully.`
        });
      }
      
      res.status(201).json({
        success: true,
        data: {
          contract
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Get contract by ID
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getContractById: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const contractId = req.params.id;
      
      const contract = await Contract.findOne({ _id: contractId, userId });
      
      if (!contract) {
        return next(new ApiError('Contract not found', 404));
      }
      
      res.status(200).json({
        success: true,
        data: {
          contract
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Update contract
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  updateContract: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const contractId = req.params.id;
      const { name, description, status } = req.body;
      
      const contract = await Contract.findOneAndUpdate(
        { _id: contractId, userId },
        { name, description, status, lastUpdated: Date.now() },
        { new: true, runValidators: true }
      );
      
      if (!contract) {
        return next(new ApiError('Contract not found', 404));
      }
      
      res.status(200).json({
        success: true,
        data: {
          contract
        }
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Delete contract
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  deleteContract: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const contractId = req.params.id;
      
      const contract = await Contract.findOneAndDelete({ _id: contractId, userId });
      
      if (!contract) {
        return next(new ApiError('Contract not found', 404));
      }
      
      // Delete related security issues
      await SecurityIssue.deleteMany({ contractId });
      
      // Delete related optimizations
      await Optimization.deleteMany({ contractId });
      
      // Delete related notifications
      await Notification.deleteMany({ relatedContract: contractId });
      
      res.status(200).json({
        success: true,
        message: 'Contract deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Analyze contract for security issues
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  analyzeContract: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const contractId = req.params.id;
      
      const contract = await Contract.findOne({ _id: contractId, userId });
      
      if (!contract) {
        return next(new ApiError('Contract not found', 404));
      }
      
      // Update contract status to analyzing
      contract.status = 'analyzing';
      await contract.save();
      
      // In a real implementation, this would trigger an asynchronous analysis job
      // For now, we'll simulate it with a simple response
      
      // Get socket.io instance
      const io = req.app.get('io');
      if (io) {
        io.to(userId.toString()).emit('analysis_started', {
          contractId: contract._id,
          message: 'Contract analysis started'
        });
      }
      
      res.status(202).json({
        success: true,
        message: 'Contract analysis started',
        data: {
          contractId: contract._id
        }
      });
      
      // In a real implementation, the analysis would be done in a background job
      // and the results would be saved to the database
      // For demo purposes, we'll simulate some security issues after a delay
      setTimeout(async () => {
        try {
          // Simulate finding security issues
          const securityIssues = [
            {
              contractId: contract._id,
              title: 'Reentrancy Vulnerability',
              description: 'The contract is vulnerable to reentrancy attacks due to state changes after external calls.',
              severity: 'critical',
              type: 'reentrancy',
              lineNumber: 42,
              codeSnippet: 'function withdraw(uint amount) public {\n  require(balances[msg.sender] >= amount);\n  (bool success, ) = msg.sender.call{value: amount}("");\n  require(success);\n  balances[msg.sender] -= amount;\n}',
              remediation: 'Update state variables before making external calls or use a reentrancy guard.',
              aiGenerated: true
            },
            {
              contractId: contract._id,
              title: 'Unchecked Return Value',
              description: 'The contract does not check the return value of a low-level call.',
              severity: 'medium',
              type: 'unchecked-return',
              lineNumber: 78,
              codeSnippet: 'address.call{value: amount}("");',
              remediation: 'Always check the return value of low-level calls.',
              aiGenerated: true
            }
          ];
          
          // Save security issues to database
          const savedIssues = await SecurityIssue.insertMany(securityIssues);
          
          // Update contract with security issues and score
          contract.status = 'active';
          contract.securityScore = 65; // Example score
          contract.analysis = {
            lastAnalyzed: new Date(),
            nextScheduled: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days later
            issues: savedIssues.map(issue => issue._id)
          };
          await contract.save();
          
          // Create notification for security issues
          await Notification.create({
            userId,
            title: 'Security Issues Detected',
            message: `${savedIssues.length} security issues found in your contract ${contract.name}.`,
            type: 'security',
            severity: 'warning',
            relatedContract: contract._id
          });
          
          // Emit socket event with analysis results
          if (io) {
            io.to(userId.toString()).emit('analysis_completed', {
              contractId: contract._id,
              securityScore: contract.securityScore,
              issuesCount: savedIssues.length
            });
          }
        } catch (error) {
          console.error('Error in background analysis:', error);
          
          // Update contract status back to active in case of error
          contract.status = 'active';
          await contract.save();
        }
      }, 5000); // Simulate 5 second delay for analysis
      
    } catch (error) {
      next(error);
    }
  },
  
  /**
   * Get security issues for a contract
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getContractIssues: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const contractId = req.params.id;
      
      // Verify contract belongs to user
      const contract = await Contract.findOne({ _id: contractId, userId });
      
      if (!contract) {
        return next(new ApiError('Contract not found', 404));
      }
      
      // Get security issues
      const issues = await SecurityIssue.find({ contractId })
        .sort({ severity: 1, createdAt: -1 });
      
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
   * Get optimization suggestions for a contract
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  getContractOptimizations: async (req, res, next) => {
    try {
      const userId = req.user._id;
      const contractId = req.params.id;
      
      // Verify contract belongs to user
      const contract = await Contract.findOne({ _id: contractId, userId });
      
      if (!contract) {
        return next(new ApiError('Contract not found', 404));
      }
      
      // Get optimizations
      const optimizations = await Optimization.find({ contractId })
        .sort({ impact: 1, createdAt: -1 });
      
      res.status(200).json({
        success: true,
        data: {
          optimizations
        }
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = { contractController };