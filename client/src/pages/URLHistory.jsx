import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2 } from "lucide-react";
export default function History() {
const [history, setHistory] = useState([]);
const [loading, setLoading] = useState(true);
const navigate = useNavigate();
const fetchHistory = async () => {
  setLoading(true);
  try {
    const res = await fetch("http://localhost:4000/api/safe-browsing/history", {
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to fetch history");
    const data = await res.json();
    setHistory(data.history.reverse()); // ✅ correct
  } catch (err) {
    toast.error(err.message);
  } finally {
    setLoading(false);
  }
};
const clearHistory = async () => {
  if (!window.confirm("Are you sure you want to clear all history?")) return;
  try {
    const res = await fetch("http://localhost:4000/api/safe-browsing/clear-history", {
      method: "DELETE",
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to clear history");
    toast.success("History cleared!");
    setHistory([]);
  } catch (err) {
    toast.error(err.message);
  }
};
useEffect(() => {
  fetchHistory();
}, []);
return (
  <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex flex-col items-center p-6 text-white relative">
    <ToastContainer theme="dark" />
    {/* Back Button */}
    <button
      onClick={() => navigate("/scan")}
      className="absolute top-6 left-6 flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg text-white transition"
    >
      <ArrowLeft size={18} /> Back
    </button>
    {/* Clear Button */}
    {history.length > 0 && (
      <button
        onClick={clearHistory}
        className="absolute top-6 right-6 flex items-center gap-2 bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg text-white transition"
      >
        <Trash2 size={18} /> Clear All
      </button>
    )}
    {/* Title */}
    <motion.h1
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="text-5xl font-extrabold text-cyan-400 mb-10 tracking-wide drop-shadow-[0_0_15px_#06b6d4]"
    >
      Scan History
    </motion.h1>
    {/* History Content */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-3xl p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-cyan-500/30 shadow-[0_0_25px_rgba(6,182,212,0.2)]"
    >
      {loading ? (
        <p className="text-center text-gray-300">Loading history...</p>
      ) : history.length === 0 ? (
        <p className="text-center text-gray-400">No scans yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {history.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="p-4 bg-black/40 border border-cyan-500/20 rounded-lg shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold break-all">{item.url}</p>
                <p className="text-sm text-gray-400 mt-1">
                  {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>
              <span
                className={`mt-3 sm:mt-0 px-4 py-2 rounded-lg font-bold ${
                  item.prediction === "phishing"
                    ? "bg-red-600 text-white"
                    : "bg-green-600 text-white"
                }`}
              >
                {item.prediction === "phishing" ? "⚠️ Phishing" : "✅ Safe"}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  </div>
);
}
