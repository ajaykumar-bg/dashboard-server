const operationMetricsSchema = {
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
};

module.exports = operationMetricsSchema;
