// RECONSTRUCTED: the report shows a screenshot of the Profile page ("ViewProfile")
// but not its source code. This is a simple page in the same style as the others.
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { User, Mail, ShieldCheck, ShieldAlert, Clock, LogOut, Pencil } from "lucide-react";
import { AppContext } from "../context/AppContext";

export default function Profile() {
  const { user, isAuthenticated, backendUrl, logoutUser } = useContext(AppContext);
  const navigate = useNavigate();

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white gap-4">
        <p className="text-gray-300">You need to log in to see your profile.</p>
        <button
          onClick={() => navigate("/login")}
          className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-700"
        >
          Go to Login
        </button>
      </div>
    );
  }

  const sendOtp = async () => {
    try {
      const res = await fetch(`${backendUrl}/api/auth/send-verify-otp`, {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        toast.success(data.message || "OTP sent to your email");
        navigate("/verify-email");
      } else {
        toast.error(data.message || "Could not send OTP");
      }
    } catch {
      toast.error("Server error. Try again later.");
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    navigate("/");
  };

  const joined = user.joinedAt ? new Date(user.joinedAt).toLocaleDateString() : "—";

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white py-16 px-6 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-900/60 backdrop-blur-xl border border-purple-800/40 rounded-2xl shadow-[0_0_30px_rgba(139,92,246,0.3)] w-full max-w-xl p-8 h-fit"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-4xl font-bold">
            {user.name?.[0]?.toUpperCase() || <User />}
          </div>
          <h1 className="text-3xl font-bold text-purple-400 mt-4">{user.name}</h1>
        </div>

        <div className="space-y-4 text-gray-300">
          <div className="flex items-center gap-3">
            <Mail className="text-purple-400" size={18} /> {user.email}
          </div>
          <div className="flex items-center gap-3">
            {user.isVerified ? (
              <>
                <ShieldCheck className="text-green-400" size={18} /> Email verified
              </>
            ) : (
              <>
                <ShieldAlert className="text-yellow-400" size={18} /> Email not verified
                <button
                  onClick={sendOtp}
                  className="ml-auto px-3 py-1 text-sm rounded-lg bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Verify now
                </button>
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Clock className="text-purple-400" size={18} /> Member since {joined}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
          <button
            onClick={() => navigate("/profile/edit")}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-purple-700/40"
          >
            <Pencil size={16} /> Edit
          </button>
          <button
            onClick={() => navigate("/history")}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500"
          >
            <Clock size={16} /> History
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </motion.div>
    </div>
  );
}
