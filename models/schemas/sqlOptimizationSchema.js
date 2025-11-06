const sqlOptimizationSchema = {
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
};

module.exports = sqlOptimizationSchema;
