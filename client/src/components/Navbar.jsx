import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { UserCircle } from "lucide-react";
import { User, Pencil, Settings, Clock, HelpCircle, LogOut } from "lucide-react";
export default function Navbar() {
  const navigate = useNavigate();
const { user, isAuthenticated, setIsAuthenticated, setUser, backendUrl } = useContext(AppContext);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onDoc = (e) => {
      if (!e.target.closest(".px-navbar")) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);
  const handleLogout = async () => {
    try {
      await fetch(`${backendUrl}/api/auth/logout`, { method: "POST", credentials: "include" });
      setIsAuthenticated(false);
      setUser(null);
      navigate("/");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };
  const avatarContent = () => {
    if (user && user.avatarUrl)
      return (
        <img
          src={user.avatarUrl}
          alt="avatar"
          className="w-10 h-10 rounded-full object-cover"
        />
      );
    if (user && user.name)
      return (
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-white font-semibold">
          {getInitials(user.name)}
        </div>
      );
    return <UserCircle className="w-9 h-9 text-white" />;
  };
  function getInitials(name) {
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }
  return (
    <header className="px-navbar bg-gradient-to-r from-blue-600 to-indigo-600 text-white fixed top-0 left-0 w-full z-50">
  <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 sm:py-5 shadow-md">
        {/* Left - Logo + Brand */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/favicon.png" alt="PhishX Logo" className="w-9 h-9" />
          <span className="font-bold text-xl">PhishX</span>
        </Link>
        {/* Middle - Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
  <Link
    to="/"
    className="relative group font-medium"
  >
    Home
    <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
  </Link>
  <Link
    to="/scan"
    className="relative group font-medium"
  >
    Scan
    <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
  </Link>
  <Link
    to="/breach"
    className="relative group font-medium"
  >
    Breach Checker
    <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
  </Link>
  <Link
    to="/about"
    className="relative group font-medium"
  >
    About
    <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
  </Link>
  <Link
    to="/contact"
    className="relative group font-medium"
  >
    Contact Us
    <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
  </Link>
</nav>
        {/* Right - Auth Buttons or Avatar - Now properly aligned to right */}
        <div className="relative flex items-center gap-4 justify-end w-[120px]">
          {!isAuthenticated ? (
            <div className="flex items-center gap-4">
              <Link to="/login" className="px-4 py-2 bg-white text-indigo-700 rounded-full font-medium">
                Login
              </Link>
              <Link to="/signup" className="px-4 py-2 bg-white text-indigo-700 rounded-full font-medium">
                Signup
              </Link>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((v) => !v);
                }}
                className="flex items-center justify-center focus:outline-none"
              >
                {avatarContent()}
              </button>
              {/* Dropdown */}
          {open && (
  <div className="absolute right-0 mt-3 w-56 bg-gray-900/95 backdrop-blur-xl border border-purple-700/40 rounded-2xl shadow-[0_0_15px_rgba(139,92,246,0.3)] overflow-hidden animate-fadeIn z-50">
    {/* Header */}
    <div className="p-4 border-b border-purple-800/40">
      <div className="font-semibold text-purple-400 flex items-center gap-2">
        <User className="w-4 h-4 text-purple-400" />
        {user?.name || user?.username || "User"}
      </div>
      <div className="text-sm text-gray-300 truncate">{user?.email}</div>
    </div>
    {/* Dropdown Items */}
    <ul className="flex flex-col py-2">
      <li>
        <Link
          to="/profile"
          className="flex items-center gap-2 px-5 py-3 text-sm text-gray-200 hover:bg-purple-700/20 hover:text-purple-300 transition-all duration-200"
        >
          <User className="w-4 h-4" />
          View Profile
        </Link>
      </li>
      <li>
        <Link
          to="/profile/edit"
          className="flex items-center gap-2 px-5 py-3 text-sm text-gray-200 hover:bg-purple-700/20 hover:text-purple-300 transition-all duration-200"
        >
          <Pencil className="w-4 h-4" />
          Edit Profile
        </Link>
      </li>
      <li>
        <Link
          to="/settings"
          className="flex items-center gap-2 px-5 py-3 text-sm text-gray-200 hover:bg-purple-700/20 hover:text-purple-300 transition-all duration-200"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>
      </li>
      <li>
        <Link
          to="/history"
          className="flex items-center gap-2 px-5 py-3 text-sm text-gray-200 hover:bg-purple-700/20 hover:text-purple-300 transition-all duration-200"
        >
          <Clock className="w-4 h-4" />
          Scan History
        </Link>
      </li>
      <li>
        <Link
          to="/help"
          className="flex items-center gap-2 px-5 py-3 text-sm text-gray-200 hover:bg-purple-700/20 hover:text-purple-300 transition-all duration-200"
        >
          <HelpCircle className="w-4 h-4" />
          Help & Support
        </Link>
      </li>
      <li>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 w-full text-left px-5 py-3 text-sm text-red-400 hover:bg-red-700/20 transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </li>
    </ul>
  </div>
)}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
