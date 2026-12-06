import React, { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Loader2 } from "lucide-react";
export default function VerifyEmail() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const handleVerify = async () => {
    if (!otp.trim()) {
      toast.warn("Please enter the OTP!", { position: "top-right" });
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/auth/verify-account`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // ✅ correct placement
        body: JSON.stringify({ otp }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        toast.success("✅ Email verified successfully!", { position: "top-right" });
          // setUser((prev) => prev ? { ...prev, isVerified: true } : prev);
        setTimeout(() => {
          window.location.href = "/profile";
        }, 2000);
      } else {
        toast.error(data.message || "Invalid OTP. Please try again.", { position: "top-right" });
      }
    } catch (error) {
      console.error("Error verifying email:", error);
      toast.error("⚠️ Something went wrong during verification.", { position: "top-right" });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white px-4">
      <div className="bg-gray-900/60 backdrop-blur-xl border border-purple-800/40 rounded-2xl shadow-[0_0_30px_rgba(139,92,246,0.3)] w-full max-w-md p-8 text-center">
        <h1 className="text-3xl font-bold text-purple-400 mb-4">Verify Your Email</h1>
        <p className="text-gray-400 mb-6">
          We’ve sent a one-time password (OTP) to your registered email.
        </p>
        <input
          type="text"
          maxLength={6}
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full p-3 text-center text-lg tracking-widest bg-gray-800/60 border border-purple-700/40 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 mb-6"
        />
        <button
          onClick={handleVerify}
          disabled={loading}
          className={`w-full py-3 flex items-center justify-center gap-2 rounded-xl text-lg font-medium transition-all duration-300 shadow-lg
            ${loading
              ? "bg-purple-700 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700"} text-white`}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin w-5 h-5" /> Verifying...
            </>
          ) : (
            "Verify Email"
          )}
        </button>
      </div>
    </div>
  );
}
