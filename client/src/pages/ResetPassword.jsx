import React, { useState, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  // ✅ Handle OTP input
  const handleOtpChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1].focus();
  };
  // ✅ Handle Paste
  const handlePaste = (e) => {
    const pasteData = e.clipboardData.getData("text").slice(0, 6).split("");
    const newOtp = [...otp];
    for (let i = 0; i < pasteData.length; i++) {
      if (/^[0-9]$/.test(pasteData[i])) newOtp[i] = pasteData[i];
    }
    setOtp(newOtp);
  };
  // ✅ Handle Form Submit
  const handleReset = async (e) => {
    e.preventDefault();
    const otpString = otp.join("");
    if (otpString.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }
    try {
      const res = await axios.post(`${backendUrl}/api/auth/reset-password`, {
        email,
        otp: otpString,
        password,
      });
      toast.success(res.data.message || "Password reset successful!");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP or request failed");
    }
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-900 text-white px-4">
      <form
        onSubmit={handleReset}
        className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md"
      >
        {/* 🔙 Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm mb-4 text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} /> Back
        </button>
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Reset Password
        </h2>
        {/* ✉️ Email */}
        <label className="block text-sm mb-1">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 mb-5 focus:outline-none focus:border-purple-500"
          required
        />
        {/* 🔢 OTP Boxes */}
        <label className="block text-sm mb-2">Enter OTP</label>
        <div
          className="flex justify-between mb-5"
          onPaste={handlePaste}
        >
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleOtpChange(e.target.value, index)}
              ref={(el) => (inputRefs.current[index] = el)}
              className="w-12 h-12 text-center text-xl rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-purple-500"
            />
          ))}
        </div>
        {/* 🔒 Password with Eye Toggle */}
        <label className="block text-sm mb-1">New Password</label>
        <div className="relative mb-6">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-purple-500 pr-10"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-gray-400 hover:text-white"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {/* 🔘 Submit Button */}
        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 p-3 rounded-lg transition"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
}
