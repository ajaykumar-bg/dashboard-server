const DashboardConfig = require('../models/DashboardConfig');

// @desc    Get active dashboard configuration
// @route   GET /api/dashboard
// @access  Public
const getDashboardConfig = async (req, res, next) => {
  try {
    console.log('📊 Fetching active dashboard configuration...');

    const config = await DashboardConfig.getActiveConfig();

    if (!config) {
      console.log('⚠️  No active dashboard configuration found');
      return res.status(404).json({
        success: false,
        message: 'No dashboard configuration found',
        data: null,
      });
    }

    console.log('✅ Dashboard configuration retrieved successfully');
    res.status(200).json({
      success: true,
      message: 'Dashboard configuration retrieved successfully',
      data: config.getFormattedData(),
    });
  } catch (error) {
    console.error('❌ Error retrieving dashboard configuration:', error);
    next(error);
  }
};

// @desc    Save dashboard configuration
// @route   POST /api/dashboard
// @access  Public
const saveDashboardConfig = async (req, res, next) => {
  try {
    console.log('💾 Saving dashboard configuration...');

    const configData = req.body;

    // Validate required fields
    if (!configData || Object.keys(configData).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Dashboard configuration data is required',
        data: null,
      });
    }

    // Create or update configuration
    const savedConfig = await DashboardConfig.createOrUpdateConfig(configData);

    console.log('✅ Dashboard configuration saved successfully');
    res.status(201).json({
      success: true,
      message: 'Dashboard configuration saved successfully',
      data: savedConfig.getFormattedData(),
    });
  } catch (error) {
    console.error('❌ Error saving dashboard configuration:', error);

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map((err) => ({
        field: err.path,
        message: err.message,
        value: err.value,
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors,
        data: null,
      });
    }

    next(error);
  }
};

// @desc    Get dashboard configuration history
// @route   GET /api/dashboard/history
// @access  Public
const getDashboardHistory = async (req, res, next) => {
  try {
    console.log('📚 Fetching dashboard configuration history...');

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const history = await DashboardConfig.find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-__v');

    const total = await DashboardConfig.countDocuments();

    console.log(`✅ Retrieved ${history.length} configuration records`);
    res.status(200).json({
      success: true,
      message: 'Dashboard configuration history retrieved successfully',
      data: {
        configurations: history,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalRecords: total,
          hasNextPage: page < Math.ceil(total / limit),
          hasPrevPage: page > 1,
        },
      },
    });
  } catch (error) {
    console.error('❌ Error retrieving dashboard history:', error);
    next(error);
  }
};

// @desc    Delete a dashboard configuration
// @route   DELETE /api/dashboard/:id
// @access  Public
const deleteDashboardConfig = async (req, res, next) => {
  try {
    console.log(`🗑️  Deleting dashboard configuration: ${req.params.id}`);

    const config = await DashboardConfig.findById(req.params.id);

    if (!config) {
      return res.status(404).json({
        success: false,
        message: 'Dashboard configuration not found',
        data: null,
      });
    }

    // Don't allow deletion of active configuration
    if (config.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete active dashboard configuration',
        data: null,
      });
    }

    await DashboardConfig.findByIdAndDelete(req.params.id);

    console.log('✅ Dashboard configuration deleted successfully');
    res.status(200).json({
      success: true,
      message: 'Dashboard configuration deleted successfully',
      data: null,
    });
  } catch (error) {
    console.error('❌ Error deleting dashboard configuration:', error);
    next(error);
  }
};

module.exports = {
  getDashboardConfig,
  saveDashboardConfig,
  getDashboardHistory,
  deleteDashboardConfig,
};
