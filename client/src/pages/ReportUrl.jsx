// src/pages/ReportUrl.jsx
import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ArrowLeft, Flag } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function ReportUrl() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    reporterName: "",
    reporterEmail: "",
    url: "",
    category: "phishing",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const validateUrl = (value) => {
    try {
      // basic URL validation
      new URL(value);
      return true;
    } catch {
      return false;
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.reporterEmail || !form.url) {
      toast.error("Email and URL are required.");
      return;
    }
    if (!validateUrl(form.url)) {
      toast.error("Please enter a valid URL (including https:// or http://).");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/report`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("✅ Report submitted — thank you!");
        setTimeout(() => navigate("/"), 1200);
      } else {
        toast.error(data.message || "Failed to submit report. Try again later.");
      }
    } catch (err) {
      console.error("Report submit error:", err);
      toast.error("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-gray-900/60 backdrop-blur-xl rounded-2xl p-8 border border-purple-800/40">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-purple-300 mb-4"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <div className="flex items-center gap-3 mb-6">
          <Flag className="text-red-500" />
          <h1 className="text-2xl font-bold text-purple-400">Report a Suspicious URL</h1>
        </div>
        <p className="text-gray-400 mb-6">
          If you found a suspicious link or content, report it here. Our team will
          review the submission as soon as possible.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Your Email *</label>
            <input
              name="reporterEmail"
              value={form.reporterEmail}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl bg-gray-800/50 border border-purple-700/30 outline-none text-white"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Your Name (optional)</label>
            <input
              name="reporterName"
              value={form.reporterName}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-gray-800/50 border border-purple-700/30 outline-none text-white"
              placeholder="Name (optional)"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">URL to Report *</label>
            <input
              name="url"
              value={form.url}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl bg-gray-800/50 border border-purple-700/30 outline-none text-white"
              placeholder="https://suspicious.example.com"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-gray-800/50 border border-purple-700/30 outline-none text-white"
            >
              <option value="phishing">Phishing</option>
              <option value="scam">Scam</option>
              <option value="malware">Malware</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Additional details (optional)</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              className="w-full p-3 rounded-xl bg-gray-800/50 border border-purple-700/30 outline-none text-white"
              placeholder="Where did you find it? message text? any extra context..."
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-red-600 hover:bg-red-500 rounded-xl disabled:opacity-50"
            >
              {loading ? "Sending..." : "Submit Report"}
            </button>
            <button
              type="button"
              onClick={() => setForm({
                reporterName: "",
                reporterEmail: "",
                url: "",
                category: "phishing",
                description: "",
              })}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl"
            >
              Clear
            </button>
          </div>
        </form>
        <p className="text-gray-500 text-sm mt-6">
          We respect your privacy. Your report will be reviewed by the PhishX team.
        </p>
        <ToastContainer />
      </div>
    </div>
  );
}
