const serviceScopesSchema = {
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
};

module.exports = serviceScopesSchema;
