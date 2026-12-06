import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { User, Mail, Lock, ArrowLeft, Image } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function EditProfile() {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [avatarPreview, setAvatarPreview] = useState(user?.avatarUrl || "");
  const [avatarFile, setAvatarFile] = useState(null);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    // ✅ Basic validation
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      toast.error("❌ Passwords do not match!");
      return;
    }
    // ✅ In real backend: send FormData to API
    toast.success("✅ Profile updated successfully (Demo Mode)");
    setTimeout(() => navigate("/profile"), 2000);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white py-16 px-6 flex justify-center">
      <div className="bg-gray-900/60 backdrop-blur-xl border border-purple-800/40 rounded-2xl shadow-[0_0_30px_rgba(139,92,246,0.3)] w-full max-w-3xl p-8">
        {/* Back Button */}
        <button
          onClick={() => navigate("/profile")}
          className="flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-6 transition-all"
        >
          <ArrowLeft size={18} /> Back to Profile
        </button>
        <h2 className="text-3xl font-bold text-center text-purple-400 mb-8">
          Edit Profile
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Avatar Upload */}
          <div className="flex flex-col items-center">
            <label className="relative w-28 h-28 rounded-full overflow-hidden cursor-pointer group border-2 border-purple-600/40 hover:border-purple-500 transition-all">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <Image size={36} />
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </label>
            <p className="text-gray-400 text-sm mt-2">Click to change avatar</p>
          </div>
          {/* Name */}
          <div>
            <label className="block text-gray-400 mb-1">Full Name</label>
            <div className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-xl border border-purple-700/30">
              <User className="text-purple-400" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="bg-transparent w-full focus:outline-none text-white"
                placeholder="Enter your name"
                required
              />
            </div>
          </div>
          {/* Email */}
          <div>
            <label className="block text-gray-400 mb-1">Email</label>
            <div className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-xl border border-purple-700/30">
              <Mail className="text-purple-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="bg-transparent w-full focus:outline-none text-white"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>
          {/* Password Change Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 mb-1">Old Password</label>
              <div className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-xl border border-purple-700/30">
                <Lock className="text-purple-400" />
                <input
                  type="password"
                  name="oldPassword"
                  value={formData.oldPassword}
                  onChange={handleChange}
                  className="bg-transparent w-full focus:outline-none text-white"
                  placeholder="Enter old password"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-400 mb-1">New Password</label>
              <div className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-xl border border-purple-700/30">
                <Lock className="text-purple-400" />
                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  className="bg-transparent w-full focus:outline-none text-white"
                  placeholder="Enter new password"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-gray-400 mb-1">Confirm Password</label>
              <div className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-xl border border-purple-700/30">
                <Lock className="text-purple-400" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="bg-transparent w-full focus:outline-none text-white"
                  placeholder="Confirm new password"
                />
              </div>
            </div>
          </div>
          {/* Buttons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              type="submit"
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-lg transition-all duration-300"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => navigate("/profile")}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl shadow-lg transition-all duration-300"
            >
              Cancel
            </button>
          </div>
        </form>
        <ToastContainer />
      </div>
    </div>
  );
}
