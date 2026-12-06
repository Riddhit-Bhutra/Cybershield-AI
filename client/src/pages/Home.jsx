// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Search, Database, BarChart3 } from "lucide-react";
import Footer from "@/components/Footer";
const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden pt-0">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent animate-pulse" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent animate-pulse" />
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center px-4 py-20 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-pink-500"
        >
          Protect Your Digital Identity with PhishX
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-4 max-w-2xl text-gray-300"
        >
          Real-time URL scanning and breach monitoring powered by trusted threat
          intelligence sources.
        </motion.p>
        {/* Service Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          <Link to="/scan">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 backdrop-blur-lg p-8 rounded-xl border border-white/10 shadow-lg cursor-pointer flex flex-col items-center text-center"
            >
              <Search className="h-12 w-12 text-cyan-400 mb-4" />
              <h2 className="text-2xl font-bold text-cyan-400 mb-2">
                Start Scan
              </h2>
              <p className="text-gray-300 text-sm">
                Scan suspicious URLs with multiple antivirus engines.
              </p>
            </motion.div>
          </Link>
          <Link to="/breach">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 backdrop-blur-lg p-8 rounded-xl border border-white/10 shadow-lg cursor-pointer flex flex-col items-center text-center"
            >
              <Database className="h-12 w-12 text-green-400 mb-4" />
              <h2 className="text-2xl font-bold text-green-400 mb-2">
                Breach Checker
              </h2>
              <p className="text-gray-300 text-sm">
                Find out if your email is exposed in known data breaches.
              </p>
            </motion.div>
          </Link>
          <Link to="/PasswordChecker">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 backdrop-blur-lg p-8 rounded-xl border border-white/10 shadow-lg cursor-pointer flex flex-col items-center text-center"
            >
              <ShieldCheck className="h-12 w-12 text-pink-400 mb-4" />
              <h2 className="text-2xl font-bold text-pink-400 mb-2">
                Password Checker
              </h2>
              <p className="text-gray-300 text-sm">
                Test if your password is safe or found in breaches.
              </p>
            </motion.div>
          </Link>
        </div>
      </div>
{/* Feature Section */}
<section className="bg-[#0b0e17] py-20 px-8 md:px-20">
  <h2 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
    Core Security Features
  </h2>
  <div className="grid md:grid-cols-4 gap-8">
    {[
      {
        icon: (
          <div className="text-cyan-400">
            <i className="fa-solid fa-shield-halved text-3xl"></i>
          </div>
        ),
        title: "Real-Time Threat Detection",
        desc: "Instantly analyzes suspicious URLs and flags phishing sites using AI-based risk scoring.",
      },
      {
        icon: (
          <div className="text-cyan-400">
            <i className="fa-solid fa-lock text-3xl"></i>
          </div>
        ),
        title: "Secure Data Handling",
        desc: "All user data and scan results are safely stored and encrypted in our secure cloud backend.",
      },
      {
        icon: (
          <div className="text-cyan-400">
            <i className="fa-solid fa-database text-3xl"></i>
          </div>
        ),
        title: "Breach & Password Safety Check",
        desc: "Cross-verifies your email and passwords against known breach databases to keep your identity safe.",
      },
      {
        icon: (
          <div className="text-pink-400">
            <i className="fa-solid fa-users text-3xl"></i>
          </div>
        ),
        title: "Community Reporting System",
        desc: "Users can report new phishing URLs to help others stay protected — building a safer web together.",
      },
    ].map((feature, index) => (
      <div
        key={index}
        className="p-8 rounded-2xl bg-gradient-to-b from-[#10131c] to-[#0a0d14] border border-gray-800 shadow-md hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300"
      >
        <div className="flex flex-col items-start space-y-4">
          {feature.icon}
          <h3 className="text-lg font-semibold text-cyan-400">
            {feature.title}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
        </div>
      </div>
    ))}
  </div>
</section>
{/* Footer Section */}
<Footer/>
    </div>
  );
};
export default Home;
