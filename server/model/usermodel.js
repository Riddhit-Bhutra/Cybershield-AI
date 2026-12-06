// RECONSTRUCTED (see "9.1 Table Design" in the report for the intended fields)
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatarUrl: { type: String, default: null },
    isVerified: { type: Boolean, default: false },
    verifyotp: { type: String, default: "" },
    verifyotpexpiresat: { type: Date, default: null },
    resetpasswordotp: { type: String, default: "" },
    resetpasswordotpexpiresat: { type: Date, default: null },
  },
  { timestamps: true }
);

const Usermodel = mongoose.models.user || mongoose.model("user", userSchema);
export default Usermodel;
