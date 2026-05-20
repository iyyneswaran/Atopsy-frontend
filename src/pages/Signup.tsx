import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authService } from "../services/auth.service";
import { useAuth } from "../context/AuthContext";
import { Shield, Fingerprint, Lock, Terminal, User, Building } from "lucide-react";
import { motion } from "framer-motion";

export default function Signup() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    role: "INVESTIGATOR", // Default role
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await authService.register(formData);
      if (response.success && response.data) {
        login(response.data.user);
        navigate("/");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Registration rejected. Invalid clearance parameters.",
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

        <div className="flex flex-col items-center mb-8">
          <Shield className="text-cyan-400 w-10 h-10 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] mb-4" />
          <h2 className="text-2xl font-bold tracking-[0.2em] uppercase text-center text-cyan-50 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
            CLEARANCE REQUEST
          </h2>
          <p className="text-cyan-500/70 font-mono text-[10px] mt-2 tracking-widest text-center flex items-center gap-2 uppercase">
            <Terminal className="w-3 h-3" /> Register Investigative Identity
          </p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-red-950/50 border border-red-500/50 text-red-400 p-3 rounded mb-6 text-[10px] font-mono text-center flex items-center justify-center gap-2"
          >
            <Lock className="w-3 h-3" /> {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-1.5 px-1">First Name</label>
              <div className="relative">
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded p-2.5 pl-8 text-xs font-mono text-cyan-100 focus:border-cyan-400 outline-none transition-all"
                  placeholder="John"
                  required
                />
                <User className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-cyan-600" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-1.5 px-1">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-slate-700 rounded p-2.5 text-xs font-mono text-cyan-100 focus:border-cyan-400 outline-none transition-all"
                placeholder="Doe"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-1.5 px-1">Email / Badge ID</label>
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-slate-700 rounded p-2.5 pl-8 text-xs font-mono text-cyan-100 focus:border-cyan-400 outline-none transition-all"
                placeholder="operative@atopsy.io"
                required
              />
              <Fingerprint className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-cyan-600" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-1.5 px-1">Security Role</label>
            <div className="relative">
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-slate-700 rounded p-2.5 pl-8 text-xs font-mono text-cyan-100 focus:border-cyan-400 outline-none transition-all appearance-none"
              >
                <option value="INVESTIGATOR">Field Investigator</option>
                <option value="FORENSIC_EXPERT">Forensic Expert</option>
                <option value="ADMIN">System Administrator</option>
              </select>
              <Building className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-cyan-600" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-1.5 px-1">Passcode</label>
            <div className="relative">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-slate-700 rounded p-2.5 pl-8 text-xs font-mono text-cyan-100 focus:border-cyan-400 outline-none transition-all"
                placeholder="••••••••"
                required
              />
              <Lock className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-cyan-600" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-4 bg-cyan-950 hover:bg-cyan-900 text-cyan-400 border border-cyan-500 hover:border-cyan-300 font-mono text-xs tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] relative overflow-hidden group"
          >
            {loading ? "PROCESSING..." : "SUBMIT CLEARANCE"}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-800 text-center">
          <Link to="/login" className="text-[10px] font-mono text-cyan-600 hover:text-cyan-400 uppercase tracking-widest">
            Return to Secure Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
