const express = require('express');
const router = express.Router();
const { validate } = require('../middleware/validation.middleware');
const { securityController } = require('../controllers/security.controller');
const { securityValidation } = require('../validations/security.validation');

/**
 * @route   GET /api/security/issues
 * @desc    Get all security issues for user's contracts
 * @access  Private
 */
router.get('/issues', securityController.getAllIssues);

/**
 * @route   GET /api/security/issues/:id
 * @desc    Get security issue by ID
 * @access  Private
 */
router.get('/issues/:id', securityController.getIssueById);

/**
 * @route   PUT /api/security/issues/:id
 * @desc    Update security issue status
 * @access  Private
 */
router.put('/issues/:id', 
  validate(securityValidation.updateIssueSchema),
  securityController.updateIssue
);

/**
 * @route   GET /api/security/dashboard
 * @desc    Get security dashboard data
 * @access  Private
 */
router.get('/dashboard', securityController.getSecurityDashboard);

/**
 * @route   POST /api/security/scan
 * @desc    Scan all contracts for security issues
 * @access  Private
 */
router.post('/scan', securityController.scanAllContracts);

module.exports = router;