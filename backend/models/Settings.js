const mongoose = require("mongoose");

const SettingsSchema = new mongoose.Schema({
  riskThreshold: {
    type: Number,
    default: 0.6
  }
});

module.exports = mongoose.model("Settings", SettingsSchema);
