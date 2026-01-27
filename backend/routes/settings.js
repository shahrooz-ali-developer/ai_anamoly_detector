const express = require("express");
const router = express.Router();
const Settings = require("../models/Settings");

// Get current settings
router.get("/", async (req, res) => {
  let settings = await Settings.findOne();
  if (!settings) {
    settings = await Settings.create({});
  }
  res.json(settings);
});

// Update threshold
router.put("/", async (req, res) => {
  const { riskThreshold } = req.body;

  let settings = await Settings.findOne();
  if (!settings) {
    settings = await Settings.create({ riskThreshold });
  } else {
    settings.riskThreshold = riskThreshold;
    await settings.save();
  }

  res.json(settings);
});

module.exports = router;
