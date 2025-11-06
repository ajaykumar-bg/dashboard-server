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

module.exports = productRoadmapItemSchema;
