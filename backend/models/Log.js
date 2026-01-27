const mongoose = require("mongoose");

const LogSchema = new mongoose.Schema({
  prompt: String,
  response: String,
  anomalyScore: Number,
  reasons: [String],
  flagged: Boolean,
  reviewed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Log", LogSchema);
