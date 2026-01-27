const express = require("express");
const router = express.Router();
const Log = require("../models/Log");

router.get("/", async (req, res) => {
  const total = await Log.countDocuments();
  const flagged = await Log.countDocuments({ flagged: true });
  const reviewed = await Log.countDocuments({ reviewed: true });

  const avgScoreAgg = await Log.aggregate([
    { $group: { _id: null, avg: { $avg: "$anomalyScore" } } }
  ]);

  res.json({
    totalLogs: total,
    flaggedLogs: flagged,
    reviewedLogs: reviewed,
    avgScore: avgScoreAgg[0]?.avg?.toFixed(2) || 0
  });
});

module.exports = router;
