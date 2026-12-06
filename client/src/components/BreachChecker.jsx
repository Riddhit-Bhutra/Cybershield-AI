import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, ShieldCheck, MailSearch } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
export default function BreachChecker() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const handleCheck = async () => {
    if (!email.trim()) {
      setResult({
        breached: false,
        message: "⚠️ Please enter a valid email address.",
      });
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const resp = await fetch("http://localhost:4000/api/breach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        credentials: "include",
      });
      const data = await resp.json();
      console.log("✅ API Response:", data);
      if (!resp.ok || data.error) {
        throw new Error(data.error || "Error fetching breach data");
      }
      // ✅ Adaptable structure (handles IPQS or custom backend)
      const breached = data.exposed || data.breached || false;
      const leaked = data || null;
      setResult({
        breached,
        message: breached
          ? "⚠️ Your email was found in a dark web breach!"
          : "✅ Your email appears safe.",
        leaked,
      });
    } catch (err) {
      console.error("❌ Fetch error:", err);
      setResult({
        breached: false,
        message: "❌ Server error, please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white p-4">
      <Card className="w-full max-w-md bg-slate-900/60 backdrop-blur-md border border-slate-700 shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold flex items-center justify-center gap-2">
            <MailSearch className="w-6 h-6 text-cyan-400" />
            Dark Web Breach Checker
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3">
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-slate-800 text-white border border-slate-700 placeholder:text-gray-400 focus:ring-2 focus:ring-cyan-400"
            />
            <Button
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold transition-all"
              onClick={handleCheck}
              disabled={loading}
            >
              {loading ? "Checking..." : "Check Breach"}
            </Button>
          </div>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-xl border mt-4 transition-all ${
                result.breached
                  ? "bg-red-900/40 border-red-700 text-red-300"
                  : "bg-green-900/30 border-green-700 text-green-300"
              }`}
            >
              <div className="flex items-center gap-2 font-medium">
                {result.breached ? (
                  <ShieldAlert className="w-5 h-5 text-red-400" />
                ) : (
                  <ShieldCheck className="w-5 h-5 text-green-400" />
                )}
                <span>{result.message}</span>
              </div>
              {/* === Extra Leak Info (IPQS-style fields) === */}
                        {result.leaked && (
            <div className="mt-3 text-sm space-y-1">
                <p>
                <strong>First Seen:</strong>{" "}
                {result.leaked.first_seen?.human ||
                    result.leaked.first_seen?.iso ||
                    "N/A"}
                </p>
                <p>
                <strong>Password Exposed:</strong>{" "}
                {result.leaked.plain_text_password ? "Yes" : "No"}
                </p>
                {result.leaked.source && (
                <p>
                    <strong>Source:</strong>{" "}
                    {Array.isArray(result.leaked.source)
                    ? result.leaked.source.join(", ")
                    : result.leaked.source}
                </p>
                )}
                {/* ✅ Enterprise notice */}
                {Array.isArray(result.leaked.source) &&
                result.leaked.source.some((s) =>
                    s.toLowerCase().includes("enterprise")
                ) && (
                    <p className="text-xs text-gray-400 mt-1">
                    ℹ️ Full breach source details require an Enterprise API plan.
                    </p>
                )}
            </div>
            )}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
