const vulnerabilitiesSchema = {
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
};

module.exports = vulnerabilitiesSchema;
