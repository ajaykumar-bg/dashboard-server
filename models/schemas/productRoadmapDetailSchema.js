const mongoose = require('mongoose');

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

module.exports = productRoadmapDetailSchema;
