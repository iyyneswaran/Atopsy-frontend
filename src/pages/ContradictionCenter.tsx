import React from 'react';
import { ShieldAlert, AlertTriangle, ChevronRight, Activity, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContradictionCenter: React.FC = () => {
  const anomalies = [
    { 
      id: 'ANM-001', 
      severity: 'CRITICAL', 
      title: 'Lividity vs TOD Mismatch', 
      desc: 'Fixed dorsal lividity contradicts the reported body position (found prone) and estimated TOD.',
      confidence: 94,
      aiNote: 'Suggests body was moved at least 6 hours post-mortem before discovery.'
    },
    { 
      id: 'ANM-002', 
      severity: 'HIGH', 
      title: 'Location Ping Discrepancy', 
      desc: 'Victim phone pinged Tower 12 (3 miles away) 2 hours after estimated physiological death.',
      confidence: 88,
      aiNote: 'Device was likely transported by a secondary party post-incident.'
    },
    { 
      id: 'ANM-003', 
      severity: 'MEDIUM', 
      title: 'Toxicology Inconsistency', 
      desc: 'Blood alcohol level of 0.15% does not align with CCTV footage showing perfect motor coordination 10 mins prior.',
      confidence: 72,
      aiNote: 'Potential lab error or rapid ingestion just before the incident.'
    }
  ];

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-wider text-red-500 flex items-center gap-3">
            <ShieldAlert className="w-6 h-6" /> CONTRADICTION CENTER
          </h1>
          <p className="text-sm text-red-500/70 font-mono mt-1">AI-DETECTED INVESTIGATIVE ANOMALIES</p>
        </div>
        <div className="flex items-center gap-4 bg-red-950/20 border border-red-900/50 px-4 py-2 rounded-lg">
          <Activity className="w-5 h-5 text-red-500 animate-pulse" />
          <span className="text-red-400 font-mono text-sm tracking-widest font-bold">3 CRITICAL ANOMALIES</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {anomalies.map((anom, i) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            key={anom.id} 
            className={`glass-panel border-l-4 relative overflow-hidden group hover:bg-slate-900/80 transition-all ${
              anom.severity === 'CRITICAL' ? 'border-l-red-500' : anom.severity === 'HIGH' ? 'border-l-orange-500' : 'border-l-amber-500'
            }`}
          >
            {anom.severity === 'CRITICAL' && (
              <div className="absolute inset-0 bg-red-500/5 animate-pulse pointer-events-none"></div>
            )}
            
            <div className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border tracking-widest ${
                    anom.severity === 'CRITICAL' ? 'bg-red-950/50 text-red-400 border-red-500/50' : 
                    anom.severity === 'HIGH' ? 'bg-orange-950/50 text-orange-400 border-orange-500/50' : 
                    'bg-amber-950/50 text-amber-400 border-amber-500/50'
                  }`}>
                    {anom.severity}
                  </span>
                  <span className="text-xs font-mono text-slate-500">{anom.id}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-200 mb-2">{anom.title}</h3>
                <p className="text-slate-400 text-sm max-w-3xl">{anom.desc}</p>
              </div>

              <div className="w-full md:w-64 bg-slate-950/50 border border-slate-800 rounded-lg p-4 relative overflow-hidden">
                <div className="flex items-center gap-2 text-cyan-400 mb-2">
                  <Zap className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold tracking-widest">AI REASONING</span>
                </div>
                <p className="text-xs text-slate-300 italic">"{anom.aiNote}"</p>
                <div className="mt-4 flex justify-between items-center text-[10px] font-mono text-slate-500 border-t border-slate-800 pt-2">
                  <span>CONFIDENCE</span>
                  <span className="text-cyan-400">{anom.confidence}%</span>
                </div>
              </div>

              <button className="h-12 w-12 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500 transition-colors group-hover:bg-slate-800">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
