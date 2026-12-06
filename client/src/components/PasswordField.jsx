import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, Loader2 } from 'lucide-react';
export default function PasswordField({ onValid }) {
  const [pwd, setPwd] = useState('');
  const [status, setStatus] = useState(null);
  const check = async () => {
    setStatus('checking');
    const resp = await fetch('http://localhost:4000/api/password/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pwd }),
      credentials: 'include',
    });
    const data = await resp.json();
    if (!data.ok) return setStatus('error');
    if (data.pwned) {
      setStatus({
        type: 'bad',
        msg: `⚠️ This password appeared ${data.count.toLocaleString()} times in breaches. Pick another.`,
      });
    } else {
      setStatus({ type: 'good', msg: '✅ Looks good! Not found in known breaches.' });
      onValid?.(pwd);
    }
  };
  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-2xl shadow-lg w-full max-w-md mx-auto">
      <motion.input
        type="password"
        value={pwd}
        onChange={(e) => setPwd(e.target.value)}
        placeholder="Enter a strong password"
        className="w-full px-4 py-2 text-black border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
        whileFocus={{ scale: 1.02 }}
      />
      <motion.button
        type="button"
        onClick={check}
        disabled={!pwd || status === 'checking'}
        className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl font-medium shadow hover:bg-blue-700 transition disabled:opacity-50"
        whileTap={{ scale: 0.95 }}
      >
        {status === 'checking' ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> Checking...
          </>
        ) : (
          'Check Password'
        )}
      </motion.button>
      {status && status !== 'checking' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`flex items-start gap-2 p-3 w-full rounded-lg text-sm ${
            status.type === 'good'
              ? 'bg-green-50 text-green-700 border border-green-200'
              : status.type === 'bad'
              ? 'bg-red-50 text-red-700 border border-red-200'
              : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
          }`}
        >
          {status.type === 'good' && <ShieldCheck className="w-5 h-5 shrink-0" />}
          {status.type === 'bad' && <AlertTriangle className="w-5 h-5 shrink-0" />}
          <p>{status.msg || 'Something went wrong, try again.'}</p>
        </motion.div>
      )}
    </div>
  );
}
