import React from 'react';
import { Search, Bell, Shield, Terminal, Fingerprint } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const TopNavbar: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="h-16 border-b border-cyan-900/30 bg-slate-950/80 backdrop-blur-md px-6 flex items-center justify-between z-10 relative">
      <div className="flex items-center gap-6 flex-1">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-500" />
          <span className="font-mono text-xs text-cyan-500/80 tracking-widest uppercase">
            SECURE NETWORK // ENCRYPTED
          </span>
        </div>

        <div className="flex-1 max-w-xl relative hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600" />
          <input 
            type="text" 
            placeholder="Search forensic database, entities, or cases..." 
            className="w-full bg-slate-900/50 border border-cyan-900/50 rounded-md py-1.5 pl-10 pr-4 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
            <kbd className="bg-slate-800 text-[10px] text-slate-400 px-1.5 py-0.5 rounded font-mono border border-slate-700">CTRL</kbd>
            <kbd className="bg-slate-800 text-[10px] text-slate-400 px-1.5 py-0.5 rounded font-mono border border-slate-700">K</kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <button className="relative text-slate-400 hover:text-cyan-400 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse"></span>
          </button>
          <button className="text-slate-400 hover:text-cyan-400 transition-colors">
            <Shield className="w-5 h-5" />
          </button>
        </div>

        <div className="h-8 w-px bg-slate-800"></div>

        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider group-hover:text-cyan-400 transition-colors">
              {user?.name || 'Authorized Personnel'}
            </div>
            <div className="text-[10px] text-cyan-600 font-mono uppercase tracking-widest">
              {user?.role || 'Clearance Level 5'}
            </div>
          </div>
          <div className="w-9 h-9 rounded bg-slate-900 border border-cyan-800 flex items-center justify-center group-hover:border-cyan-400 transition-colors shadow-[0_0_10px_rgba(6,182,212,0.1)] group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Fingerprint className="w-5 h-5 text-cyan-500" />
          </div>
        </div>
      </div>
    </div>
  );
};
