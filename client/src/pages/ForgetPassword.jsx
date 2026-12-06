import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Mail, Loader2 } from "lucide-react"; // ✅ icons import
export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const handleSendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        `${backendUrl}/api/auth/send-ResetPasswordEmail`,
        { email }
      );
      toast.success(res.data.message || "Reset email sent successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send email");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <form
        onSubmit={handleSendEmail}
        className="bg-gray-900/60 backdrop-blur-xl border border-purple-800/40 rounded-2xl shadow-[0_0_30px_rgba(139,92,246,0.3)] w-full max-w-md p-8"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-purple-400">
          Forgot Password
        </h2>
        {/* Email Input */}
        <label className="block mb-2 text-sm text-gray-300">
          Enter your registered email
        </label>
        <div className="relative mb-6">
          <Mail className="absolute left-3 top-2.5 text-purple-400" size={20} />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-800 border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-400"
            placeholder="you@example.com"
            required
          />
        </div>
        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full flex justify-center items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg shadow-md transition-all duration-300 ${
            loading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              Sending...
            </>
          ) : (
            "Send Reset Link"
          )}
        </button>
      </form>
    </div>
  );
}
