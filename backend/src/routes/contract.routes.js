const express = require('express');
const router = express.Router();
const { validate } = require('../middleware/validation.middleware');
const { contractController } = require('../controllers/contract.controller');
const { contractValidation } = require('../validations/contract.validation');

/**
 * @route   GET /api/contracts
 * @desc    Get all user contracts
 * @access  Private
 */
router.get('/', contractController.getUserContracts);

/**
 * @route   POST /api/contracts
 * @desc    Add a new contract
 * @access  Private
 */
router.post('/', 
  validate(contractValidation.addContractSchema),
  contractController.addContract
);

/**
 * @route   GET /api/contracts/:id
 * @desc    Get contract by ID
 * @access  Private
 */
router.get('/:id', contractController.getContractById);

/**
 * @route   PUT /api/contracts/:id
 * @desc    Update contract
 * @access  Private
 */
router.put('/:id', 
  validate(contractValidation.updateContractSchema),
  contractController.updateContract
);

/**
 * @route   DELETE /api/contracts/:id
 * @desc    Delete contract
 * @access  Private
 */
router.delete('/:id', contractController.deleteContract);

/**
 * @route   POST /api/contracts/:id/analyze
 * @desc    Analyze contract for security issues
 * @access  Private
 */
router.post('/:id/analyze', contractController.analyzeContract);

/**
 * @route   GET /api/contracts/:id/issues
 * @desc    Get security issues for a contract
 * @access  Private
 */
router.get('/:id/issues', contractController.getContractIssues);

/**
 * @route   GET /api/contracts/:id/optimizations
 * @desc    Get optimization suggestions for a contract
 * @access  Private
 */
router.get('/:id/optimizations', contractController.getContractOptimizations);

module.exports = router;