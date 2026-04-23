const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    sport: { type: String, required: true },
    matches: { type: Number, default: 0 },
    recentForm: { type: Number, min: 0, max: 100, required: true },
    fitness: { type: Number, min: 0, max: 100, required: true },
    experience: { type: Number, min: 0, max: 100, required: true },
    consistency: { type: Number, min: 0, max: 100, required: true },
    stats: {
      goals: { type: Number, default: 0 },
      assists: { type: Number, default: 0 },
      strikeRate: { type: Number, default: 0 },
      average: { type: Number, default: 0 }
    },
    activity: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Player', playerSchema);
