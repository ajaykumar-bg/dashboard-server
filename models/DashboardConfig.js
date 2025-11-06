const mongoose = require('mongoose');

const productRoadmapItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    year: {
      type: String,
      required: [true, 'Year is required'],
      trim: true,
    },
    type: {
      type: String,
      required: [true, 'Type is required'],
      enum: ['Re-Platform', 'Upgrade'],
    },
  },
  { _id: false }
);

const productRoadmapDetailSchema = new mongoose.Schema(
  {
    goLive: {
      type: String,
      required: [true, 'Go-Live date is required'],
      trim: true,
    },
    scope: {
      type: String,
      required: [true, 'Scope is required'],
      trim: true,
    },
    region: {
      type: String,
      required: [true, 'Region is required'],
      trim: true,
    },
    health: {
      type: String,
      required: [true, 'Health status is required'],
      enum: ['Green', 'Yellow', 'Red'],
      default: 'Green',
    },
    currentStatus: {
      type: String,
      required: [true, 'Current status is required'],
      enum: ['Completed', 'Planning', 'In Progress'],
    },
    overallSummary: {
      type: String,
      required: [true, 'Overall summary is required'],
      trim: true,
    },
  },
  { _id: false }
);

const dashboardConfigSchema = new mongoose.Schema(
  {
    // Tech Debt Configuration
    techDebt: {
      reductionPercentage: {
        type: Number,
        required: [true, 'Tech debt reduction percentage is required'],
        min: [0, 'Reduction percentage must be at least 0'],
        max: [100, 'Reduction percentage cannot exceed 100'],
      },
      region: {
        type: String,
        required: [true, 'Region is required'],
        enum: ['MENA+', 'APAC', 'EMEA', 'Americas'],
        default: 'MENA+',
      },
      objectDecommission: {
        completed: {
          type: Number,
          required: [true, 'Completed objects count is required'],
          min: [0, 'Completed objects must be at least 0'],
        },
        total: {
          type: Number,
          required: [true, 'Total objects count is required'],
          min: [1, 'Total objects must be at least 1'],
        },
        percentage: {
          type: Number,
          required: [true, 'Decommission percentage is required'],
          min: [0, 'Percentage must be at least 0'],
          max: [100, 'Percentage cannot exceed 100'],
        },
      },
      unusedObjectsDecommissioning: {
        percentage: {
          type: Number,
          required: [
            true,
            'Unused objects decommissioning percentage is required',
          ],
          min: [0, 'Percentage must be at least 0'],
          max: [100, 'Percentage cannot exceed 100'],
        },
        status: {
          type: String,
          required: [true, 'Decommissioning status is required'],
          enum: ['Complete', 'In Progress', 'Pending'],
        },
      },
    },

    // App RAT Configuration
    appRat: {
      totalSavings: {
        type: Number,
        required: [true, 'Total savings is required'],
        min: [0, 'Total savings must be at least 0'],
      },
      sapMobilePlatform: {
        maintenanceBase: {
          type: Number,
          required: [true, 'Maintenance base is required'],
          min: [0, 'Maintenance base must be at least 0'],
        },
        yearlyMaintenance: {
          type: Number,
          required: [true, 'Yearly maintenance is required'],
          min: [0, 'Yearly maintenance must be at least 0'],
        },
        percentageValue: {
          type: Number,
          min: [0, 'Percentage value must be at least 0'],
          max: [100, 'Percentage value cannot exceed 100'],
        },
      },
      sapCEPortal: {
        computeCost: {
          type: Number,
          required: [true, 'Compute cost is required'],
          min: [0, 'Compute cost must be at least 0'],
        },
      },
    },

    // AI Index Configuration
    aiIndex: {
      adoptionRate: {
        type: Number,
        required: [true, 'AI adoption rate is required'],
        min: [0, 'Adoption rate must be at least 0'],
      },
      hoursSaved: {
        type: Number,
        required: [true, 'Hours saved is required'],
        min: [0, 'Hours saved must be at least 0'],
      },
      dollarsSaved: {
        type: Number,
        required: [true, 'Dollars saved is required'],
        min: [0, 'Dollars saved must be at least 0'],
      },
      useCases: {
        type: Number,
        required: [true, 'Use cases count is required'],
        min: [0, 'Use cases must be at least 0'],
      },
    },

    // Vulnerabilities Configuration
    vulnerabilities: {
      customCode: {
        detected: {
          type: Number,
          required: [true, 'Detected vulnerabilities count is required'],
          min: [0, 'Detected count must be at least 0'],
        },
        remediated: {
          type: Number,
          required: [true, 'Remediated vulnerabilities count is required'],
          min: [0, 'Remediated count must be at least 0'],
        },
        remaining: {
          type: Number,
          required: [true, 'Remaining vulnerabilities count is required'],
          min: [0, 'Remaining count must be at least 0'],
        },
      },
      sapPortal: {
        total: {
          type: Number,
          required: [true, 'Total SAP Portal vulnerabilities is required'],
          min: [0, 'Total count must be at least 0'],
        },
        remediated: {
          type: Number,
          required: [true, 'Remediated SAP Portal vulnerabilities is required'],
          min: [0, 'Remediated count must be at least 0'],
        },
        remaining: {
          type: Number,
          required: [true, 'Remaining SAP Portal vulnerabilities is required'],
          min: [0, 'Remaining count must be at least 0'],
        },
      },
    },

    // Service Scopes Configuration
    serviceScopes: {
      ricefs: {
        type: Number,
        required: [true, 'RICEFS count is required'],
        min: [0, 'RICEFS count must be at least 0'],
      },
      fioriApps: {
        type: Number,
        required: [true, 'Fiori Apps count is required'],
        min: [0, 'Fiori Apps count must be at least 0'],
      },
      retrofits: {
        type: Number,
        required: [true, 'Retrofits count is required'],
        min: [0, 'Retrofits count must be at least 0'],
      },
      liveCompare: {
        count: {
          type: Number,
          required: [true, 'Live Compare count is required'],
          min: [0, 'Live Compare count must be at least 0'],
        },
        type: {
          type: String,
          required: [true, 'Live Compare type is required'],
          enum: ['Executions', 'Operations', 'Analysis'],
        },
      },
    },

    // SQL Optimization Configuration
    sqlOptimization: {
      queries: {
        analyzed: {
          type: Number,
          required: [true, 'Analyzed queries count is required'],
          min: [0, 'Analyzed count must be at least 0'],
        },
        dispositioned: {
          type: Number,
          required: [true, 'Dispositioned queries count is required'],
          min: [0, 'Dispositioned count must be at least 0'],
        },
        inProgress: {
          type: Number,
          required: [true, 'In progress queries count is required'],
          min: [0, 'In progress count must be at least 0'],
        },
        optimized: {
          type: Number,
          required: [true, 'Optimized queries count is required'],
          min: [0, 'Optimized count must be at least 0'],
        },
      },
      performance: {
        memoryReduction: {
          value: {
            type: Number,
            required: [true, 'Memory reduction value is required'],
            min: [0, 'Memory reduction must be at least 0'],
          },
          unit: {
            type: String,
            required: [true, 'Memory reduction unit is required'],
            enum: ['GB', 'TB', 'MB'],
          },
        },
        executionTimeReduction: {
          value: {
            type: Number,
            required: [true, 'Execution time reduction value is required'],
            min: [0, 'Execution time reduction must be at least 0'],
          },
          unit: {
            type: String,
            required: [true, 'Execution time reduction unit is required'],
            enum: ['Seconds', 'Minutes', 'Hours'],
          },
        },
      },
    },

    // Operation Metrics Configuration
    operationMetrics: {
      created: {
        type: Number,
        required: [true, 'Created operations count is required'],
        min: [0, 'Created count must be at least 0'],
      },
      active: {
        type: Number,
        required: [true, 'Active operations count is required'],
        min: [0, 'Active count must be at least 0'],
      },
      closed: {
        type: Number,
        required: [true, 'Closed operations count is required'],
        min: [0, 'Closed count must be at least 0'],
      },
    },

    // Product Roadmap Configuration
    productRoadmap: {
      items: [productRoadmapItemSchema],
      details: [productRoadmapDetailSchema],
    },

    // Metadata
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
