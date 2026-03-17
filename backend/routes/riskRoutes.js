const express = require("express");
const router = express.Router();

const {
  analyzeRisk,
  getRiskHistory,
  chatWithRiskAI
} = require("../controllers/riskController");

const authMiddleware = require("../middleware/authMiddleware");


router.post("/analyze", authMiddleware, analyzeRisk);

router.get("/history", authMiddleware, getRiskHistory);

/* AI CHAT ROUTE */

router.post("/chat", authMiddleware, chatWithRiskAI);


module.exports = router;