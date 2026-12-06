import React from "react";
import PasswordField from "../components/PasswordField";
const PasswordChecker = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex flex-col items-center justify-center text-white px-4">
      <div className="max-w-md w-full bg-white/5 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/10">
        <h1 className="text-2xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-cyan-400">
          Password Breach Checker
        </h1>
        <p className="text-sm text-gray-300 text-center mb-6">
          Check if your password has ever appeared in known data breaches.
        </p>
        <PasswordField />
      </div>
    </div>
  );
};
export default PasswordChecker;
