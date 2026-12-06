import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext.jsx";
export default function Login() {
  const { loginUser } = useAppContext(); // ✅ Get login function from context
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    // ✅ Use context login() function instead of fetch()
    const res = await loginUser(form.email, form.password);
    setLoading(false);
    if (res.success) {
      setMessage(" Login successful! Redirecting...");
      setTimeout(() => navigate("/"), 1200);
    } else {
      setMessage(` ${res.message || "Login failed"}`);
    }
    setLoading(false);
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black p-6 text-white">
      {/* Title */}
      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold text-cyan-400 drop-shadow-lg mb-6"
      >
        🔐 Login
      </motion.h1>
      {/* Form Card */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-6 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg border border-white/20"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-cyan-400" size={20} />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="w-full pl-10 p-3 rounded-lg bg-black/30 text-white placeholder-gray-400 outline-none border border-cyan-500 focus:ring-2 focus:ring-cyan-400 transition"
            />
          </div>
          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-cyan-400" size={20} />
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full pl-10 p-3 rounded-lg bg-black/30 text-white placeholder-gray-400 outline-none border border-cyan-500 focus:ring-2 focus:ring-cyan-400 transition"
            />
          </div>
          {/* Forgot Password */}
          <div className="text-right text-sm">
            <Link
              to="/forgot-password"
              className="text-cyan-400 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          {/* Submit */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 rounded-lg text-black font-semibold shadow-md transition disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "⏳ Logging in..." : "🚀 Login"}
          </motion.button>
        </form>
        {/* Message */}
        {message && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`mt-4 text-center font-medium ${
              message.includes("✅")
                                                      ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </motion.div>
        )}
        {/* Sign up option */}
        <div className="mt-6 text-center text-sm text-gray-300">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-cyan-400 hover:underline">
            Sign up
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
