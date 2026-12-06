import { Github, Linkedin, Mail } from "lucide-react";
export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#0a0f1c] to-[#101826] text-gray-300 py-8 border-t border-gray-700 shadow-lg">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        {/* Left Section */}
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h2 className="text-2xl font-bold text-cyan-400">PhishX</h2>
          <p className="text-sm text-gray-400 mt-1">
            Protecting users from phishing threats with AI-driven intelligence.
          </p>
        </div>
        {/* Right Section (Lucide Icons) */}
        <div className="flex flex-col items-center md:items-end">
          <h3 className="text-lg font-semibold text-cyan-300 mb-3">Connect With Us</h3>
          <div className="flex space-x-5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition transform hover:scale-110"
            >
              <Github size={22} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition transform hover:scale-110"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="mailto:jaiswarvivek989@gmail.com"
              className="hover:text-cyan-400 transition transform hover:scale-110"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>
      {/* Bottom Line */}
      <div className="text-center text-sm text-gray-500 mt-6 border-t border-gray-700 pt-3">
        © {new Date().getFullYear()} PhishX. All rights reserved.
      </div>
    </footer>
  );
}
