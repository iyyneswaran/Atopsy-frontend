import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authService } from "../services/auth.service";
import { useAuth } from "../context/AuthContext";
import { Shield, Fingerprint, Lock, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await authService.login({ email, password });
      if (response.success && response.data) {
        login(response.data.user);
        navigate("/");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Authorization Denied. Invalid clearance.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950"></div>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.2) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        {/* Animated scanline */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent h-full w-full animate-[scan_4s_linear_infinite]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel w-full max-w-md p-10 relative z-10 border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.15)]"
      >
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-cyan-500/50"></div>
        <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-cyan-500/50"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-cyan-500/50"></div>
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-cyan-500/50"></div>

        <div className="flex flex-col items-center mb-10">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="mb-6 relative"
          >
            <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-ping"></div>
            <Shield className="text-cyan-400 w-12 h-12 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
          </motion.div>
          <h2 className="text-3xl font-bold tracking-[0.2em] uppercase text-center text-cyan-50 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
            ATOPSY
          </h2>
          <p className="text-cyan-500/70 font-mono text-xs mt-2 tracking-widest text-center flex items-center gap-2">
            <Terminal className="w-3 h-3" /> SECURE TERMINAL ACCESS
          </p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-red-950/50 border border-red-500/50 text-red-400 p-3 rounded mb-6 text-sm font-mono text-center flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" /> {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-2 px-1">
              PERSONNEL IDENTIFIER
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded p-3 pl-10 text-sm font-mono text-cyan-100 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 outline-none transition-all shadow-inner"
                placeholder="investigator@atopsy.io"
                required
              />
              <Fingerprint className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-2 px-1">
              ENCRYPTED PASSCODE
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded p-3 pl-10 text-sm font-mono text-cyan-100 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 outline-none transition-all shadow-inner"
                placeholder="••••••••"
                required
              />
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-cyan-950 hover:bg-cyan-900 text-cyan-400 border border-cyan-500 hover:border-cyan-300 font-mono text-sm tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] relative overflow-hidden group"
          >
            {loading ? "AUTHENTICATING..." : "INITIATE HANDSHAKE"}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800 text-center">
          <p className="text-xs font-mono text-slate-500">
            UNAUTHORIZED ACCESS IS STRICTLY PROHIBITED
          </p>
          <Link to="/signup" className="text-[10px] font-mono text-cyan-600 hover:text-cyan-400 uppercase tracking-widest mt-2 inline-block">
            Request Clearance
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
