const techDebtSchema = {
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
      required: [true, 'Unused objects decommissioning percentage is required'],
      min: [0, 'Percentage must be at least 0'],
      max: [100, 'Percentage cannot exceed 100'],
    },
    status: {
      type: String,
      required: [true, 'Decommissioning status is required'],
      enum: ['Complete', 'In Progress', 'Pending'],
    },
  },
};

module.exports = techDebtSchema;
