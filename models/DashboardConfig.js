const mongoose = require('mongoose');

const techDebtSchema = require('./schemas/techDebtSchema');
const appRatSchema = require('./schemas/appRatSchema');
const aiIndexSchema = require('./schemas/aiIndexSchema');
const vulnerabilitiesSchema = require('./schemas/vulnerabilitiesSchema');
const serviceScopesSchema = require('./schemas/serviceScopesSchema');
const sqlOptimizationSchema = require('./schemas/sqlOptimizationSchema');
const operationMetricsSchema = require('./schemas/operationMetricsSchema');
const productRoadmapSchema = require('./schemas/productRoadmapSchema');

const dashboardConfigSchema = new mongoose.Schema(
  {
    techDebt: techDebtSchema,
    appRat: appRatSchema,
    aiIndex: aiIndexSchema,
    vulnerabilities: vulnerabilitiesSchema,
    serviceScopes: serviceScopesSchema,
    sqlOptimization: sqlOptimizationSchema,
    operationMetrics: operationMetricsSchema,
    productRoadmap: productRoadmapSchema,
    version: {
      type: String,
      default: '1.0.0',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'dashboard_configs',
  }
);

// Indexes for better performance
dashboardConfigSchema.index({ isActive: 1, updatedAt: -1 });
dashboardConfigSchema.index({ createdAt: -1 });

// Pre-save middleware to calculate percentage values
dashboardConfigSchema.pre('save', function (next) {
  // Calculate object decommission percentage
  if (this.techDebt && this.techDebt.objectDecommission) {
    const { completed, total } = this.techDebt.objectDecommission;
    if (total > 0) {
      this.techDebt.objectDecommission.percentage = parseFloat(
        ((completed / total) * 100).toFixed(2)
      );
    }
  }

  // Calculate App RAT percentage
  if (this.appRat && this.appRat.sapMobilePlatform) {
    const { maintenanceBase, yearlyMaintenance } =
      this.appRat.sapMobilePlatform;
    if (maintenanceBase > 0) {
      this.appRat.sapMobilePlatform.percentageValue = parseFloat(
        ((yearlyMaintenance / maintenanceBase) * 100).toFixed(2)
      );
    }
  }

  next();
});

// Instance method to get formatted display data
dashboardConfigSchema.methods.getFormattedData = function () {
  const obj = this.toObject();
  delete obj.__v;
  return obj;
};

// Static method to get the active configuration
dashboardConfigSchema.statics.getActiveConfig = async function () {
  return await this.findOne({ isActive: true }).sort({ updatedAt: -1 });
};

// Static method to create or update configuration
dashboardConfigSchema.statics.createOrUpdateConfig = async function (
  configData
) {
  // Deactivate all existing configs
  await this.updateMany({}, { isActive: false });

  // Create new active config
  const newConfig = new this({ ...configData, isActive: true });
  return await newConfig.save();
};

const DashboardConfig = mongoose.model(
  'DashboardConfig',
  dashboardConfigSchema
);

module.exports = DashboardConfig;
