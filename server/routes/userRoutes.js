// RECONSTRUCTED (not in the project report)
// GET /api/user/me  -> the logged-in user's profile (no password)
import express from "express";
import userAuth from "../middleware/userAuth.js";
import Usermodel from "../model/usermodel.js";

const userRouter = express.Router();

userRouter.get("/me", userAuth, async (req, res) => {
  try {
    const user = await Usermodel.findById(req.user.id).select(
      "name email avatarUrl isVerified createdAt"
    );
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default userRouter;
