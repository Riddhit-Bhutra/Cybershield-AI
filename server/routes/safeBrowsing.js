import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import URLHistory from "../model/URLHistory.js";
import userAuth from "../middleware/userAuth.js";
dotenv.config();
const safeRouter = express.Router();
safeRouter.post("/check-url", userAuth, async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });
  try {
    const apiKey = process.env.GOOGLE_API_KEY;
    // ---- STEP 1: Google Safe Browsing ----
    const gsbBody = {
      client: {
        clientId: "phishx-app",
        clientVersion: "1.0.0",
      },
      threatInfo: {
        threatTypes: [
          "MALWARE",
          "SOCIAL_ENGINEERING",
          "UNWANTED_SOFTWARE",
          "POTENTIALLY_HARMFUL_APPLICATION",
        ],
        platformTypes: ["ANY_PLATFORM"],
        threatEntryTypes: ["URL"],
        threatEntries: [{ url }],
      },
    };
    const gsbResponse = await fetch(
      `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(gsbBody),
      }
    );
    const gsbData = await gsbResponse.json();
    // ---- STEP 2: Call your Python ML API ----
    const mlResponse = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const mlData = await mlResponse.json();
  // ---- STEP 3: Combine Results ----
const isGSBUnsafe = gsbData && gsbData.matches;
const prediction = mlData.prediction?.toLowerCase();
const isMLUnsafe =
  prediction === "phishing" ||
  prediction === "malware" ||
  prediction === "defacement";
let finalResult;
if (isGSBUnsafe || isMLUnsafe) {
  finalResult = { safe: false, reason: "Detected by system" };
} else {
  finalResult = { safe: true, reason: "No threat detected" };
}
  if (!req.user) return res.status(401).json({ error: "Unauthorized" });
const history = new URLHistory({
  userId: req.user.id,
  url,
  prediction: mlData.prediction,
  source: isGSBUnsafe ? "gsb" : "model",
  safe: finalResult.safe,
});
await history.save();
    // ---- STEP 4: Send final response ----
    res.json({
      gsb: gsbData.matches || null,
      ml: mlData,
      final: finalResult,
    });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});
// ---------- NEW: GET /history (user-specific) ----------
safeRouter.get("/history", userAuth, async (req, res) => {
  try {
    const history = await URLHistory.find({ userId: req.user.id })
      .sort({ createdAt: -1 }); // latest first
    res.json({ success: true, history });
  } catch (error) {
    console.error("History fetch error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch history" });
  }
});
// ---------- ADDED (the History page calls this; it is not in the report) ----------
safeRouter.delete("/clear-history", userAuth, async (req, res) => {
  try {
    await URLHistory.deleteMany({ userId: req.user.id });
    res.json({ success: true, message: "History cleared" });
  } catch (error) {
    console.error("Clear history error:", error);
    res.status(500).json({ success: false, message: "Failed to clear history" });
  }
});

export default safeRouter;
