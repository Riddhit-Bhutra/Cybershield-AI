// RECONSTRUCTED (not in the project report)
// Mounted at /api  ->  POST /api/report
import express from "express";
import Report from "../model/Report.js";

const router = express.Router();

router.post("/report", async (req, res) => {
  try {
    const { reporterName, reporterEmail, url, category, description } = req.body;
    if (!reporterEmail || !url) {
      return res.status(400).json({ success: false, message: "Email and URL are required." });
    }
    await Report.create({ reporterName, reporterEmail, url, category, description });
    return res.json({ success: true, message: "Report submitted" });
  } catch (err) {
    console.error("Report error:", err.message);
    return res.status(500).json({ success: false, message: "Could not save report" });
  }
});

export default router;
