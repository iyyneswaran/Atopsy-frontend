import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Activity, FolderKanban, Upload, FileText, 
  Clock, AlertTriangle, Network, Search, 
  Bot, Settings, ShieldAlert, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Command Center', icon: Activity, path: '/dashboard' },
    { name: 'Active Cases', icon: FolderKanban, path: '/cases' },
    { name: 'Evidence Vault', icon: Upload, path: '/upload' },
    { name: 'Autopsy Analysis', icon: FileText, path: '/analysis' },
    { name: 'Timeline Intelligence', icon: Clock, path: '/timeline' },
    { name: 'Contradiction Center', icon: AlertTriangle, path: '/anomalies' },
    { name: 'Reconstruction', icon: Network, path: '/reconstruction' },
    { name: 'AI Copilot', icon: Bot, path: '/copilot' },
    { name: 'Audit Logs', icon: ShieldAlert, path: '/logs' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <motion.div 
      initial={{ width: 260 }}
      animate={{ width: collapsed ? 80 : 260 }}
      transition={{ type: 'spring', damping: 20, stiffness: 200 }}
      className="h-screen bg-slate-950/90 border-r border-cyan-900/50 flex flex-col relative z-20 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between p-6 border-b border-cyan-900/30">
        <AnimatePresence>
          {!collapsed && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded bg-cyan-950 border border-cyan-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                <Activity className="w-4 h-4 text-cyan-400" />
              </div>
              <span className="font-bold text-lg tracking-widest text-cyan-50 uppercase">ATOPSY</span>
            </motion.div>
          )}
        </AnimatePresence>
        
        {collapsed && (
          <div className="w-full flex justify-center">
            <div className="w-8 h-8 rounded bg-cyan-950 border border-cyan-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
              <Activity className="w-4 h-4 text-cyan-400" />
            </div>
          </div>
        )}

        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-7 bg-slate-900 border border-cyan-500/50 rounded-full p-1 hover:bg-cyan-950 text-cyan-400 z-50 shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex-1 py-6 overflow-y-auto custom-scrollbar">
        <div className="px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all group relative overflow-hidden ${
                  isActive 
                    ? 'bg-cyan-950/40 text-cyan-300 border border-cyan-500/30 shadow-[inset_0_0_15px_rgba(6,182,212,0.15)]' 
                    : 'text-slate-400 hover:bg-slate-900/50 hover:text-cyan-400'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeNavIndicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,1)]"
                  />
                )}
                <item.icon className={`w-5 h-5 flex-shrink-0 transition-colors ${isActive ? 'text-cyan-400' : 'group-hover:text-cyan-400'}`} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      exit={{ opacity: 0, x: -10 }}
                      className="font-mono text-xs uppercase tracking-wider whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </NavLink>
            );
          })}
        </div>
      </div>

      <div className="p-4 border-t border-cyan-900/30 bg-slate-950/50">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="w-10 h-10 rounded-full border border-emerald-500/50 flex items-center justify-center bg-emerald-950/30 relative">
            <div className="absolute inset-0 rounded-full animate-ping opacity-20 bg-emerald-500"></div>
            <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-[10px] text-emerald-400 font-mono tracking-widest uppercase">System Online</span>
              <span className="text-xs text-slate-500 font-mono">Ltn. Detective</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
