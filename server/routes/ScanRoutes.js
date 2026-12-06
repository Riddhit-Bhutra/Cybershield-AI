// RECONSTRUCTED (not in the project report)
// POST /api/scan  { url }  -> ML prediction only (no Google Safe Browsing, no history).
// The main scanner used by the UI is /api/safe-browsing/check-url.
import express from "express";
import fetch from "node-fetch";
import userAuth from "../middleware/userAuth.js";

const scanRouter = express.Router();

scanRouter.post("/", userAuth, async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });
  try {
    const ml = await fetch(`${process.env.ML_URL || "http://127.0.0.1:5000"}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    res.json(await ml.json());
  } catch (err) {
    res.status(502).json({ error: "ML service not reachable. Is Flask running on port 5000?" });
  }
});

export default scanRouter;
