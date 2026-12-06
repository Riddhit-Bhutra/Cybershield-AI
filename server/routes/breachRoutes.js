// routes/breachRoutes.js
import express from "express";
import axios from "axios";
import "dotenv/config";
import BreachRecord from "../model/BreachRecord.js"; //
import userAuth from "../middleware/userAuth.js";
const router = express.Router();
const IPQS_KEY = process.env.IPQS_KEY;
const IPQS_LEAKED_KEY = process.env.IPQS_LEAKED_KEY || process.env.IPQS_KEY; // fallback
// helper to safely call axios
async function safeGet(url) {
  try {
    const resp = await axios.get(url, { timeout: 12000 });
    return { ok: true, data: resp.data };
  } catch (err) {
    return { ok: false, error: err };
  }
}
router.post("/", userAuth, async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });
    // prevent localhost addresses
    if (email.includes("localhost") || email.includes("127.0.0.1")) {
      return res.json({
        success: true,
        breached: false,
        message: "Local addresses are not checked.",
        validation: null,
        leaked: null,
      });
    }
    // === Step 1: Email Validation API ===
    const validationUrl = `https://www.ipqualityscore.com/api/json/email/${IPQS_KEY}/${encodeURIComponent(email)}`;
    const validationResp = await safeGet(validationUrl);
    console.log("[DEBUG] IPQS validation raw:", validationResp.ok ? validationResp.data : validationResp.error?.message);
    let validation = validationResp.ok ? validationResp.data : { success: false, note: "Validation API unavailable" };
    // preliminary breach flag
    let breached = Boolean(validation?.leaked || validation?.breached || validation?.exposed || false);
    let source = breached ? "IPQS-validation" : null;
    let leakedInfo = null;
    // === Step 2: If not breached, call Leaked Data API ===
    const leakedKey = process.env.IPQS_LEAKED_KEY || IPQS_KEY;
    const leakedUrl = `https://www.ipqualityscore.com/api/json/leaked/email/${IPQS_LEAKED_KEY}/${encodeURIComponent(email)}`;
    const leakedResp = await safeGet(leakedUrl);
    // console.log("[DEBUG] IPQS leaked raw:", leakedResp.ok ? leakedResp.data : leakedResp.error?.message);
    if (leakedResp.ok && leakedResp.data && typeof leakedResp.data === "object") {
      leakedInfo = leakedResp.data;
      if (leakedInfo.exposed === true || leakedInfo.found === true) {
        breached = true;
        source = "IPQS-leaked";
      }
    } else {
      leakedInfo = { success: false, note: "Leaked API unavailable or returned no result" };
    }
    // === Compose final response ===
    const response = {
      success: true,
      breached,
      source: source ?? "none",
      message: breached
        ? `⚠️ Breach found (source: ${source})`
        : "✅ No breach found on available IPQS sources.",
      validation,
      leaked: leakedInfo,
    };
    // ✅ === Save to MongoDB ===
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });
    try {
      const record = new BreachRecord({
        userId: req.user.id,
        email,
        exposed: leakedInfo?.exposed || false,
        first_seen: leakedInfo?.first_seen?.human || "N/A",
        plain_text_password: leakedInfo?.plain_text_password || false,
        source: leakedInfo?.source || [],
        request_id: leakedInfo?.request_id || "",
        rawResponse: leakedInfo || {},
      });
      await record.save();
      console.log(`[DB] Breach record saved for ${email}`);
    } catch (saveErr) {
      console.error("[DB] Failed to save breach record:", saveErr.message);
    }
    return res.json(response);
  } catch (err) {
    console.error("Breach route error:", err.response?.data || err.message);
    return res.status(500).json({
      success: false,
      error: "Server error while checking breach.",
      details: err.response?.data ?? err.message,
    });
  }
});
export default router;
