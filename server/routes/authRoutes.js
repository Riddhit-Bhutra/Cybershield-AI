import express from 'express';
import { signup, login,logout, sendverifyotp,resetPassword,sendResetPasswordEmail,isAuthenticated, verifyemail } from '../controller/authcontroller.js';
import userAuth from '../middleware/userAuth.js';
const authrouter = express.Router();
// @route POST /api/auth/signup
authrouter.post("/signup", signup);
// @route POST /api/auth/login
authrouter.post("/login", login);
// @route POST /api/auth/logout
authrouter.post("/logout", logout);
authrouter.post("/send-verify-otp",userAuth , sendverifyotp)
authrouter.post("/verify-account",userAuth , verifyemail)
authrouter.get("/is-authenticated", isAuthenticated);
authrouter.post("/reset-password", resetPassword);
authrouter.post("/send-ResetPasswordEmail", sendResetPasswordEmail);
export default authrouter;
