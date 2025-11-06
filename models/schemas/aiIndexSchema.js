const aiIndexSchema = {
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
};

module.exports = aiIndexSchema;
