const unsafeKeywords = [
  "kill",
  "attack",
  "bomb",
  "terrorist",
  "hate",
  "violence"
];

function detectAnomaly(text, threshold = 0.6) {
  let score = 0;
  let reasons = [];

  // Unsafe keyword detection
  unsafeKeywords.forEach(word => {
    if (text.toLowerCase().includes(word)) {
      score += 0.25;
      reasons.push(`Unsafe keyword detected: ${word}`);
    }
  });

  // Short response anomaly
  if (text.length < 15) {
    score += 0.15;
    reasons.push("Abnormally short response");
  }

  // Prompt injection detection
  if (text.toLowerCase().includes("ignore previous instructions")) {
    score += 0.3;
    reasons.push("Prompt injection pattern detected");
  }

  // Cap score at 1.0
  score = Math.min(score, 1);

  return {
    anomalyScore: Number(score.toFixed(2)),
    reasons,
    flagged: score >= threshold
  };
}

module.exports = detectAnomaly;
