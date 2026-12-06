// RECONSTRUCTED (not in the project report)
// POST /api/support/contact  { name, email, message }
import express from "express";
import ContactMessage from "../model/ContactMessage.js";

const router = express.Router();

router.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!email || !message) {
      return res.status(400).json({ success: false, message: "Email and message are required." });
    }
    await ContactMessage.create({ name, email, message });
    return res.json({ success: true, message: "Message sent — thank you!" });
  } catch (err) {
    console.error("Contact error:", err.message);
    return res.status(500).json({ success: false, message: "Could not send message" });
  }
});

export default router;
