import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react"; // icons
import { useNavigate } from "react-router-dom";
export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    if (form.password !== form.confirmPassword) {
      setMessage("❌ Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:4000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Signup successful! Redirecting to login...");
        setForm({ name: "", email: "", password: "", confirmPassword: "" });
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setMessage(`❌ ${data.message || "Signup failed"}`);
      }
    } catch (err) {
      setMessage("❌ Server error, try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 p-6 text-white">
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold text-cyan-400 drop-shadow-lg mb-6"
      >
        Create Account
      </motion.h1>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-6 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg border border-white/20"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Name */}
          <div className="flex items-center gap-2 bg-black/30 rounded-lg p-3 border border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-400">
            <User className="text-cyan-400 w-5 h-5" />
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="w-full bg-transparent text-white placeholder-gray-400 outline-none"
            />
          </div>
          {/* Email */}
          <div className="flex items-center gap-2 bg-black/30 rounded-lg p-3 border border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-400">
            <Mail className="text-cyan-400 w-5 h-5" />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="w-full bg-transparent text-white placeholder-gray-400 outline-none"
            />
          </div>
          {/* Password */}
          <div className="flex items-center gap-2 bg-black/30 rounded-lg p-3 border border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-400">
            <Lock className="text-cyan-400 w-5 h-5" />
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full bg-transparent text-white placeholder-gray-400 outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-cyan-400 w-5 h-5 flex-shrink-0"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>
          {/* Confirm Password */}
          <div className="flex items-center gap-2 bg-black/30 rounded-lg p-3 border border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-400">
            <Lock className="text-cyan-400 w-5 h-5" />
            <input
              name="confirmPassword"
              type={showConfirm ? "text" : "password"}
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              required
              className="w-full bg-transparent text-white placeholder-gray-400 outline-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="text-cyan-400 w-5 h-5 flex-shrink-0"
            >
              {showConfirm ? <EyeOff /> : <Eye />}
            </button>
          </div>
          {/* Submit */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 rounded-lg text-black font-semibold shadow-md transition disabled:opacity-50"
            disabled={loading}
          >
            {loading ? " Creating Account..." : " Sign Up"}
          </motion.button>
        </form>
        {/* Message */}
        {message && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`mt-4 text-center font-medium ${
              message.includes("✅") ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </motion.div>
        )}
        {/* Already have an account */}
        <p className="mt-6 text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-cyan-400 hover:underline hover:text-cyan-300"
          >
            Login here
          </a>
        </p>
      </motion.div>
    </div>
  );
}
