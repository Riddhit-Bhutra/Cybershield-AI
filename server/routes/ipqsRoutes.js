// RECONSTRUCTED (not in the project report)
// GET /api/ipqs/url?url=...  -> raw IPQualityScore malicious-URL lookup (needs IPQS_KEY).
// The UI does not call this route; email breach checks live in routes/breachRoutes.js.
import express from "express";
import axios from "axios";
import userAuth from "../middleware/userAuth.js";

const ipqsrouter = express.Router();

ipqsrouter.get("/url", userAuth, async (req, res) => {
  const { url } = req.query;
  if (!url) return res.status(400).json({ error: "url query param is required" });
  if (!process.env.IPQS_KEY) return res.status(503).json({ error: "IPQS_KEY not configured" });
  try {
    const { data } = await axios.get(
      `https://www.ipqualityscore.com/api/json/url/${process.env.IPQS_KEY}/${encodeURIComponent(url)}`,
      { timeout: 12000 }
    );
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: "IPQS request failed", details: err.message });
  }
});

export default ipqsrouter;
