// src/pages/About.jsx
import { motion } from "framer-motion";
export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white py-20 px-6 flex justify-center">
      <motion.div
        className="max-w-4xl w-full bg-gray-900/60 backdrop-blur-xl border border-purple-800/40 rounded-2xl shadow-[0_0_30px_rgba(139,92,246,0.3)] p-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl font-bold text-purple-400 mb-6 text-center">About PhishX</h1>
        <p className="text-gray-300 text-lg leading-relaxed mb-4">
          <strong>PhishX</strong> is a cybersecurity web application designed to help users
          detect and prevent phishing attacks. It empowers users by scanning suspicious
          links, verifying domains, and offering awareness tools to stay safe online.
        </p>
        <p className="text-gray-400 text-base mb-6">
          Our mission is to make the web a safer place by combining AI-powered phishing
          detection with user education. PhishX not only identifies threats but also helps
          users understand how phishing works — because awareness is the first line of defense.
        </p>
        <h2 className="text-2xl font-semibold text-purple-300 mb-3">Our Vision</h2>
        <p className="text-gray-400 mb-6">
          We aim to create a future where users can browse the internet fearlessly, with full
          awareness of digital risks and smart tools to protect them from cyber threats.
        </p>
        <h2 className="text-2xl font-semibold text-purple-300 mb-3">Key Features</h2>
        <ul className="list-disc list-inside text-gray-400 space-y-2">
          <li>🔍 Real-time phishing URL detection</li>
          <li>🧠
                      Awareness-based learning for users</li>
          <li>⚙️ Secure authentication and user profiles</li>
          <li>📊 Future integration of Git-based code analysis (for dev users)</li>
        </ul>
        <p className="text-center text-gray-500 mt-10 text-sm">
                                                                                              💜
          © {new Date().getFullYear()} PhishX — Built with by Vivek Jaiswar
        </p>
      </motion.div>
    </div>
  );
}
