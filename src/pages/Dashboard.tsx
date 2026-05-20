import React from 'react';
import { motion } from 'framer-motion';
import { AICopilot } from '../components/AICopilot';
import { MultiHypothesisPanel } from '../components/MultiHypothesisPanel';
import { Clock, ShieldAlert, Activity, FileSearch, Fingerprint } from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="w-full">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-end mb-8"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ShieldAlert className="text-rose-500 w-5 h-5 animate-pulse" />
              <span className="text-rose-500 font-mono text-sm tracking-widest uppercase">Active Investigation</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white mb-2">CASE // X-992-ALPHA</h1>
            <p className="text-slate-400 font-mono text-sm">Status: Temporal Alignment Processing | Last Sync: 00:00:12s ago</p>
          </div>
          <div className="flex gap-4">
            <button className="cyber-button cyber-button-primary bg-slate-800/50 flex items-center gap-2">
              <FileSearch className="w-4 h-4" />
              <span>Evidence Vault</span>
            </button>
            <button className="cyber-button cyber-button-primary flex items-center gap-2">
              <Fingerprint className="w-4 h-4" />
              <span>Generate Report</span>
            </button>
          </div>
        </motion.div>

        {/* Intelligence Grid */}
        <div className="grid grid-cols-12 gap-6 h-[calc(100vh-200px)]">
          
          {/* Left Column: Alerts & TOD */}
          <div className="col-span-3 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-5 flex-1"
            >
              <h3 className="font-mono text-slate-300 uppercase text-sm mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-500" /> TOD Estimation Engine
              </h3>
              <div className="flex flex-col items-center justify-center py-6">
                <div className="relative w-32 h-32 rounded-full border-4 border-cyan-900/50 flex items-center justify-center mb-4">
                  <div className="absolute inset-0 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin-slow"></div>
                  <div className="text-center">
                    <span className="text-2xl font-bold text-white block">00:30</span>
                    <span className="text-[10px] text-slate-400 font-mono uppercase">EST. TIME</span>
                  </div>
                </div>
                <div className="w-full bg-slate-900/50 p-3 rounded border border-slate-800">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Confidence Interval</span>
                    <span className="text-cyan-400">± 45 mins</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full w-[88%]"></div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-5 flex-1"
            >
              <h3 className="font-mono text-slate-300 uppercase text-sm mb-4 flex items-center gap-2">
                <Activity className="w-4 h-4 text-rose-500" /> Contradiction Radar
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded text-sm">
                  <span className="text-rose-400 font-bold block mb-1">CRITICAL CONFLICT</span>
                  <span className="text-slate-300">CCTV Metadata (23:55) conflicts with TOD estimation (00:30). Suspect alibi compromised.</span>
                </div>
                <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded text-sm">
                  <span className="text-amber-400 font-bold block mb-1">ANOMALY</span>
                  <span className="text-slate-300">Autopsy rigor mortis stage advanced for reported discovery time.</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Center Column: Hypothesis Engine */}
          <div className="col-span-5 h-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="h-full"
            >
              <MultiHypothesisPanel />
            </motion.div>
          </div>

          {/* Right Column: Timeline / Entity Graph (Placeholder for React Flow) */}
          <div className="col-span-4 h-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="glass-panel p-5 h-full flex flex-col"
            >
              <h3 className="font-mono text-slate-300 uppercase text-sm mb-4">Event Reconstruction Graph</h3>
              <div className="flex-1 border border-slate-700/50 rounded-lg bg-slate-950/80 relative overflow-hidden flex items-center justify-center">
                {/* Visual placeholder for React Flow / Timeline Reconstruction */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950/80 to-slate-950"></div>
                <div className="text-center z-10">
                  <Fingerprint className="w-12 h-12 text-cyan-800 mx-auto mb-3" />
                  <p className="text-slate-500 font-mono text-sm">[ TEMPORAL GRAPH RENDERER ]</p>
                  <p className="text-slate-600 text-xs mt-1">Awaiting timeline node population...</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Global Copilot Widget */}
        <AICopilot />
      </div>
    </div>
  );
};
