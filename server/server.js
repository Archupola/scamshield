const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Scam detection logic
app.post("/analyze", (req, res) => {
  const { url } = req.body;

  let riskScore = 0;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  // Rule 1: Suspicious words
  const suspiciousWords = ["login", "verify", "bank", "secure", "update", "account"];

  suspiciousWords.forEach(word => {
    if (url.toLowerCase().includes(word)) {
      riskScore += 20;
    }
  });

  // Rule 2: IP address instead of domain
  const ipPattern = /(\d{1,3}\.){3}\d{1,3}/;
  if (ipPattern.test(url)) {
    riskScore += 30;
  }

  // Rule 3: Very long URL
  if (url.length > 75) {
    riskScore += 20;
  }

  // Limit max score to 100
  if (riskScore > 100) {
    riskScore = 100;
  }

  res.json({ riskScore });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});