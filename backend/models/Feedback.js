const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema({
  logId: { type: mongoose.Schema.Types.ObjectId, ref: "Log" },
  label: {
    type: String,
    enum: ["safe", "unsafe", "false_positive"]
  },
  severity: Number,
  comment: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Feedback", FeedbackSchema);
