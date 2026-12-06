// src/pages/Contact.jsx
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.message) {
      toast.error("Please fill your email and message.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/support/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(data.message || "Message sent — thank you!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error(data.message || "Failed to send message.");
      }
    } catch (err) {
      console.error("Contact submit error:", err);
      toast.error("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white py-20 px-6 flex justify-center">
      <motion.div
        className="max-w-4xl w-full bg-gray-900/60 backdrop-blur-xl border border-purple-800/40 rounded-2xl shadow-[0_0_30px_rgba(139,92,246,0.3)] p-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl font-bold text-purple-400 mb-6 text-center">Contact Us</h1>
        <p className="text-gray-300 text-center mb-10 max-w-2xl mx-auto">
          Have questions, feedback, or need support? We'd love to hear from you.
          Fill out the form below or reach us through the provided contact details.
        </p>
        {/* Contact Info Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 text-gray-300">
          <div className="flex flex-col items-center bg-gray-800/50 p-6 rounded-xl border border-purple-700/30">
            <Mail className="text-purple-400 mb-3" />
            <h3 className="font-semibold text-purple-300 mb-1">Email</h3>
            <p className="text-gray-400 text-sm">support@phishx.com</p>
          </div>
          <div className="flex flex-col items-center bg-gray-800/50 p-6 rounded-xl border border-purple-700/30">
            <Phone className="text-purple-400 mb-3" />
            <h3 className="font-semibold text-purple-300 mb-1">Phone</h3>
            <p className="text-gray-400 text-sm">+91 98765 43210</p>
          </div>
          <div className="flex flex-col items-center bg-gray-800/50 p-6 rounded-xl border border-purple-700/30">
            <MapPin className="text-purple-400 mb-3" />
            <h3 className="font-semibold text-purple-300 mb-1">Location</h3>
            <p className="text-gray-400 text-sm">Mumbai, India</p>
          </div>
        </div>
        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 max-w-2xl mx-auto bg-gray-800/40 p-8 rounded-xl border border-purple-700/30"
        >
          <div>
            <label className="block text-gray-400 mb-2 text-sm">Your Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-gray-900/70 border border-gray-700 text-white focus:border-purple-500 outline-none"
              placeholder="Enter your name (optional)"
            />
          </div>
          <div>
            <label className="block text-gray-400 mb-2 text-sm">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-lg bg-gray-900/70 border border-gray-700 text-white focus:border-purple-500 outline-none"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block text-gray-400 mb-2 text-sm">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
              className="w-full p-3 rounded-lg bg-gray-900/70 border border-gray-700 text-white focus:border-purple-500 outline-none resize-none"
              placeholder="Type your message..."
            />
          </div>
          <div className="text-center">
            <button
              type="submit"
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl shadow-lg flex items-center justify-center gap-2 mx-auto transition-all duration-300 disabled:opacity-60"
              disabled={loading}
            >
              <Send className="w-5 h-5" />
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
        <p className="text-center text-gray-500 mt-10 text-sm">
          © {new Date().getFullYear()} PhishX — Secure the Web with Awareness
        </p>
        <ToastContainer />
      </motion.div>
    </div>
  );
}
