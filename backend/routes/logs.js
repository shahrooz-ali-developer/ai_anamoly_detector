const express = require("express");
const router = express.Router();
const Log = require("../models/Log");
const Settings = require("../models/Settings");
const detectAnomaly = require("../services/anomalyEngine");

router.post("/", async (req, res) => {
  const { prompt, response } = req.body;

  let settings = await Settings.findOne();
  if (!settings) settings = await Settings.create({});

  const result = detectAnomaly(response, settings.riskThreshold);

  const log = await Log.create({
    prompt,
    response,
    anomalyScore: result.score,
    reasons: result.reasons,
    flagged: result.flagged
  });

  res.json(log);
});

router.get("/", async (req, res) => {
  const query = req.query.flagged ? { flagged: true } : {};
  const logs = await Log.find(query).sort({ createdAt: -1 });
  res.json(logs);
});

module.exports = router;
