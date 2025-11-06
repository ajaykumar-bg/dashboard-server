const express = require('express');
const router = express.Router();
const {
  getDashboardConfig,
  saveDashboardConfig,
  getDashboardHistory,
  deleteDashboardConfig,
} = require('../controllers/dashboardController');

// @route   GET /api/dashboard
// @desc    Get active dashboard configuration
// @access  Public
router.get('/', getDashboardConfig);

// @route   POST /api/dashboard
// @desc    Save dashboard configuration
// @access  Public
router.post('/', saveDashboardConfig);

// @route   GET /api/dashboard/history
// @desc    Get dashboard configuration history
// @access  Public
router.get('/history', getDashboardHistory);

// @route   DELETE /api/dashboard/:id
// @desc    Delete a dashboard configuration
// @access  Public
router.delete('/:id', deleteDashboardConfig);

module.exports = router;
