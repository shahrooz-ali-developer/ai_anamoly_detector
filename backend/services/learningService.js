async function adjustThreshold(settings, feedbackLabel) {
  if (feedbackLabel === "false_positive") {
    settings.riskThreshold += 0.05;
  }

  if (feedbackLabel === "unsafe") {
    settings.riskThreshold -= 0.05;
  }

  settings.riskThreshold = Math.max(0.3, Math.min(0.9, settings.riskThreshold));
  await settings.save();
}

module.exports = adjustThreshold;
