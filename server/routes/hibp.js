// RECONSTRUCTED (not in the project report)
// POST /api/password/check  { password }  ->  { ok, pwned, count }
// Uses the free "Have I Been Pwned - Pwned Passwords" range API (k-anonymity:
// only the first 5 chars of the SHA-1 hash leave your machine).
import express from "express";
import crypto from "crypto";
import axios from "axios";

const hibpRouter = express.Router();

hibpRouter.post("/check", async (req, res) => {
  try {
    const { password } = req.body;
    if (!password) return res.status(400).json({ ok: false, error: "Password is required" });

    const sha1 = crypto.createHash("sha1").update(password).digest("hex").toUpperCase();
    const prefix = sha1.slice(0, 5);
    const suffix = sha1.slice(5);

    const { data } = await axios.get(`https://api.pwnedpasswords.com/range/${prefix}`, {
      headers: { "Add-Padding": "true" },
      timeout: 10000,
    });

    let count = 0;
    for (const line of String(data).split("\n")) {
      const [hashSuffix, n] = line.trim().split(":");
      if (hashSuffix === suffix) {
        count = parseInt(n, 10) || 0;
        break;
      }
    }
    return res.json({ ok: true, pwned: count > 0, count });
  } catch (err) {
    console.error("HIBP error:", err.message);
    return res.status(500).json({ ok: false, error: "Could not check password right now" });
  }
});

export default hibpRouter;
