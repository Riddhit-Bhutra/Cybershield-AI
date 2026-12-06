import { useState } from "react";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { Clock ,Flag} from "lucide-react";
import { History } from "lucide-react"; // add this icon import
export default function Scan() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();
  const isValidUrl = (u) => {
    try {
      new URL(u);
      return true;
    } catch {
      return false;
    }
  };
  const handleScan = async (e) => {
    e.preventDefault();
    if (!isValidUrl(url)) {
      toast.error("Please enter a valid URL");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/safe-browsing/check-url`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
        credentials: "include"
      });
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setResult(data);
      toast.success("Scan complete!");
    } catch (err) {
      toast.error(err.message || "Scan failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex flex-col items-center justify-center p-6 text-white relative">
      <ToastContainer theme="dark" />
      {/* History Button */}
      <button
        onClick={() => navigate("/history")}
        className="absolute top-6 right-6 flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg text-white transition"
      >
        <Clock size={18} /> History
      </button>
      {/* Report URL Button */}
      <button
        onClick={() => navigate("/report")}
        className="absolute top-6 right-36 flex items-center gap-2 bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg text-white transition"
      >
        <Flag size={18} /> Report URL
      </button>
      {/* Title */}
      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-extrabold text-cyan-400 mb-8 tracking-wide drop-shadow-[0_0_15px_#06b6d4]"
      >
        Phishing URL Scanner
      </motion.h1>
      {/* Scanner Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-xl p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-cyan-500/30 shadow-[0_0_25px_rgba(6,182,212,0.2)]"
      >
        <form onSubmit={handleScan} className="flex flex-col gap-4">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter a URL to scan..."
            className="w-full p-3 rounded-lg bg-black/30 text-white placeholder-gray-400 border border-cyan-500 focus:ring-2 focus:ring-cyan-400 outline-none transition"
          />
          <motion.button
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-lg transition disabled:opacity-50"
          >
            {loading ? "Scanning..." : "Scan URL"}
          </motion.button>
        </form>
      {/* Result Card */}
{result && (
  <motion.div
    initial={{ y: 30, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.6 }}
    className="mt-6 p-4 bg-black/40 border border-cyan-500/30 rounded-lg shadow-lg"
  >
    <div className="flex justify-between items-center">
      <span
        className={`px-4 py-2 rounded-lg text-white font-bold ${
          result.final?.safe === false ? "bg-red-600" : "bg-green-600"
        }`}
      >
        {result.final?.safe === false
          ? `⚠️ Phishing / Malicious (${result.final?.reason})`
          : "✅ Safe"}
      </span>
      <button
        onClick={() => setResult(null)}
        className="text-cyan-400 hover:text-cyan-200 font-medium transition"
      >
        Scan Again
      </button>
    </div>
  </motion.div>
)}
      </motion.div>
    </div>
  );
}
