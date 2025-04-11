const express = require('express');
const router = express.Router();
const { validate } = require('../middleware/validation.middleware');
const { optimizationController } = require('../controllers/optimization.controller');
const { optimizationValidation } = require('../validations/optimization.validation');

/**
 * @route   GET /api/optimizations
 * @desc    Get all optimization suggestions for user's contracts
 * @access  Private
 */
router.get('/', optimizationController.getAllOptimizations);

/**
 * @route   GET /api/optimizations/:id
 * @desc    Get optimization by ID
 * @access  Private
 */
router.get('/:id', optimizationController.getOptimizationById);

/**
 * @route   PUT /api/optimizations/:id
 * @desc    Update optimization status
 * @access  Private
 */
router.put('/:id', 
  validate(optimizationValidation.updateOptimizationSchema),
  optimizationController.updateOptimization
);

/**
 * @route   POST /api/optimizations/generate
 * @desc    Generate optimization suggestions for a contract
 * @access  Private
 */
router.post('/generate', 
  validate(optimizationValidation.generateOptimizationsSchema),
  optimizationController.generateOptimizations
);

/**
 * @route   GET /api/optimizations/dashboard
 * @desc    Get optimization dashboard data
 * @access  Private
 */
router.get('/dashboard', optimizationController.getOptimizationDashboard);

module.exports = router;