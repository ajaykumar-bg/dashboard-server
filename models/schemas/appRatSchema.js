const appRatSchema = {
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
};

module.exports = appRatSchema;
