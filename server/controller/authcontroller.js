import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Usermodel from "../model/usermodel.js";
import transporter from "../config/nodemailer.js";
import { text } from "express";
// SIGNUP
export const signup = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.json({ success: false, message: 'Missing Details' });
  }
  try {
    // check if user already exists
    const existingUser = await Usermodel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already registered" });
    }
    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // create user
    const newUser = new Usermodel({
      name,
      email,
      password: hashedPassword,
      // yaha par verify otp generate karna ho to kar sakte ho
    });
    await newUser.save();
    const token = jwt.sign(
      { id: newUser._id, email: newUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    //sending a welcome email
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: newUser.email,
      subject: 'Welcome to PhishX',
      text: `Hello ${newUser.name},\n\nWelcome to PhishX! We're excited to have you on board.\n\nBest regards,\nThe PhishX Team`
    }
    try {
      await transporter.sendMail(mailOptions);
      console.log("Welcome email sent to:", newUser.email);
    } catch (err) {
      console.error("Email send failed:", err.message);
    }
    res.status(201).json({ message: "User registered successfully", userId: newUser._id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Signup failed", error: error.message });
  }
};
// LOGIN
export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.json({ success: false, message: 'Email and Password are required' });
  }
  try {
    // find user by email
    const user = await Usermodel.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid Password" });
    // create JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email , isVerified: user.isVerified,
    joinedAt: user.createdAt},
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({ success: true, message: "Login successful", token,
      user: {
        _id: user._id,
        name: user.name, // ✅ Added
        email: user.email,
        avatarUrl: user.avatarUrl || null,
          isVerified: user.isVerified, // ✅ add this
    joinedAt: user.createdAt,// Optional
      },});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};
// LOGOUT
export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });
    return res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Logout failed", error: error.message });
  }
};
//sending otp email
export const sendverifyotp = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await Usermodel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    if (user.isVerified) {
      return res.json({ success: false, message: "Account is already verified" });
    }
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    user.verifyotp = String(otp);
    user.verifyotpexpiresat = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiry
    await user.save();
    // send otp email
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: "Your OTP Code",
      text: `Your OTP code is ${otp}. It will expire in 10 minutes.`
    };
    try {
      await transporter.sendMail(mailOptions);
      return res.json({
        success: true,
        message: "Verification OTP sent on email",
        email: user.email
      });
    } catch (err) {
      console.error("Email send failed:", err.message);
      return res.status(500).json({
        success: false,
        message: "Failed to send OTP email"
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message
    });
  }
};
export const verifyemail = async (req, res) => {
  try {
    const userId = req.user.id;
    const { otp } = req.body;
    const user = await Usermodel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    // console.log("User OTP in DB:", user.verifyotp, typeof user.verifyotp);
    // console.log("OTP from req.body:", otp, typeof otp);
    // Expiry check first
    if (!user.verifyotpexpiresat || new Date() > new Date(user.verifyotpexpiresat)) {
      return res.status(400).json({ success: false, message: "OTP has expired" });
    }
    // Compare after converting both to string
    if (String(user.verifyotp) !== String(otp)) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
    user.isVerified = true;
    user.verifyotp = "";
    user.verifyotpexpiresat = null;
    await user.save();
    res.json({ success: true, message: "Email verified successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Email verification failed",
      error: error.message
    });
  }
};
//check if user is verified/authenticated
export const isAuthenticated = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ authenticated: false, message: "No token" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({
      authenticated: true,
      user: decoded,
      message: "User verified"
    });
  } catch (error) {
    res.status(500).json({
      authenticated: false,
      message: "Token invalid or expired",
      error: error.message
    });
  }
};
//send reset password email
export const sendResetPasswordEmail = async (req, res) => {
  const { email } = req.body;
  const user = await Usermodel.findOne({ email });
  if (!email) {
    return res.status(404).json({ success: false, message: "Email is required" });
  }
  try {
    const user = await Usermodel.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    user.resetpasswordotp = String(otp);
    user.resetpasswordotpexpiresat = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiry
    await user.save();
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: "Password Reset OTP",
      text: `Your OTP for password reset is: ${otp}.
      use this OTP to reset your password.`
    };
    try {
      await transporter.sendMail(mailOptions);
      return res.json({
        success: true,
        message: "Password reset email sent",
        email: user.email
      });
    } catch (err) {
      console.error("Email send failed:", err.message);
      return res.status(500).json({
        success: false,
        message: "Failed to send password reset email"
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message
    });
  }
};
//reset password
export const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  if (!email || !otp || !newPassword) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }
  try {
    const user = await Usermodel.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    // Check if OTP is valid and not expired
    if (String(user.resetpasswordotp) !== String(otp)) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
    if (!user.resetpasswordotpexpiresat || new Date() > new Date(user.resetpasswordotpexpiresat)) {
      return res.status(400).json({ success: false, message: "OTP has expired" });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    // Update password
    user.password = hashedPassword;
    user.resetpasswordotp = "";
    user.resetpasswordotpexpiresat = null;
    await user.save();
    res.json({ success: true, message: "Password reset successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Password reset failed",
      error: error.message
    });
  }
};
