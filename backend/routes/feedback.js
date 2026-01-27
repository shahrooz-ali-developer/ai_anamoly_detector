const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");
const Log = require("../models/Log");
const Settings = require("../models/Settings");
const adjustThreshold = require("../services/learningService");

router.post("/", async (req, res) => {
  const feedback = await Feedback.create(req.body);

  await Log.findByIdAndUpdate(req.body.logId, { reviewed: true });

  const settings = await Settings.findOne();
  await adjustThreshold(settings, req.body.label);

  res.json({ success: true });
});

module.exports = router;
