import React from 'react';
import { Clock, Filter, Layers, Zap, AlertTriangle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { aiService } from '../services/ai.service';
import { useAppStore } from '../store/appStore';
import { format } from 'date-fns';

export const TimelineIntelligence: React.FC = () => {
  const { activeInvestigation, processingStatus } = useAppStore();

  const { data, isLoading } = useQuery({
    queryKey: ['timeline', activeInvestigation?.id],
    queryFn: () => aiService.getTimeline(activeInvestigation!.id),
    enabled: !!activeInvestigation?.id,
  });

  // Backend mock data format: { timestamp: string, event: string }
  // Let's format it to match the UI if we receive it
  const formattedEvents = data?.timeline?.map((item: any, idx: number) => {
    const d = new Date(item.timestamp);
    return {
      time: format(d, 'HH:mm'),
      date: format(d, 'MMM dd'),
      type: item.type || 'SYSTEM',
      desc: item.event,
      source: item.source || 'Aggregated',
      reliable: item.reliable !== false,
      anomaly: item.anomaly === true
    };
  }) || [];

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-wider text-cyan-50">TIMELINE INTELLIGENCE</h1>
          <p className="text-sm text-cyan-500/70 font-mono mt-1">
            TEMPORAL RECONSTRUCTION & GAP ANALYSIS
            {activeInvestigation && ` // CASE: ${activeInvestigation.id.substring(0,8).toUpperCase()}`}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-cyan-400 transition-colors">
            <Filter className="w-3 h-3" /> FILTER
          </button>
          <button className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-cyan-400 transition-colors">
            <Layers className="w-3 h-3" /> LAYERS
          </button>
        </div>
      </div>

      {processingStatus?.isActive && (
        <div className="bg-cyan-900/40 border border-cyan-800/50 rounded-lg px-4 py-3 flex items-center justify-between text-sm font-mono">
          <div className="flex items-center gap-3 text-cyan-300">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>PIPELINE {processingStatus.stage}: {processingStatus.message}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-32 h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-cyan-500" 
                animate={{ width: `${processingStatus.progress}%` }} 
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-cyan-400 font-bold">{processingStatus.progress}%</span>
          </div>
        </div>
      )}

      <div className="glass-panel flex-1 p-8 relative overflow-hidden flex items-center justify-center">
        {/* Decorative background lines */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 49px, #06b6d4 50px)' }}></div>
        
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm z-10">
            <Loader2 className="w-12 h-12 text-cyan-500 animate-spin mb-4" />
            <div className="text-cyan-400 font-mono tracking-widest animate-pulse">RECONSTRUCTING TEMPORAL VECTORS...</div>
          </div>
        ) : !activeInvestigation ? (
          <div className="relative z-10 flex flex-col items-center justify-center text-slate-500">
            <Clock className="w-16 h-16 mb-4 opacity-50" />
            <p className="font-mono text-center">NO ACTIVE CASE SELECTED</p>
          </div>
        ) : formattedEvents.length === 0 ? (
           <div className="relative z-10 flex flex-col items-center justify-center text-slate-500">
            <Clock className="w-16 h-16 mb-4 opacity-50" />
            <p className="font-mono text-center">NO TIMELINE EVENTS DETECTED</p>
          </div>
        ) : (
          <>
            {/* Timeline Axis */}
            <div className="absolute left-1/2 top-10 bottom-10 w-0.5 bg-slate-800 -translate-x-1/2 z-0 shadow-[0_0_15px_rgba(6,182,212,0.2)]"></div>

            <div className="relative z-10 w-full max-w-4xl flex flex-col gap-12 overflow-y-auto custom-scrollbar h-full pr-4">
              {formattedEvents.map((evt: any, idx: number) => {
                const isLeft = idx % 2 === 0;
                return (
                  <motion.div 
                    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.2 }}
                    key={idx} 
                    className={`flex items-center w-full ${isLeft ? 'justify-end pr-[50%] relative right-[-1px]' : 'justify-start pl-[50%] relative left-[-1px]'}`}
                  >
                    {/* Node */}
                    <div className={`absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 bg-slate-950 z-20 ${evt.anomaly ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]'}`}></div>
                    
                    {/* Connection Line */}
                    <div className={`absolute top-1/2 -translate-y-1/2 w-8 h-0.5 bg-slate-700 ${isLeft ? 'right-[calc(50%+8px)]' : 'left-[calc(50%+8px)]'}`}></div>

                    {/* Card */}
                    <div className={`w-96 ${isLeft ? 'mr-12' : 'ml-12'}`}>
                      <div className={`p-4 rounded-lg border bg-slate-900/80 backdrop-blur-md relative overflow-hidden group hover:bg-slate-800/80 transition-all ${evt.anomaly ? 'border-red-900/50' : 'border-slate-700 hover:border-cyan-500/50'}`}>
                        
                        {evt.anomaly && (
                          <div className="absolute top-0 left-0 w-full h-1 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,1)]"></div>
                        )}
                        
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xl font-bold text-slate-200">{evt.time}</span>
                            <span className="text-xs text-slate-500 font-mono mt-1">{evt.date}</span>
                          </div>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${evt.type === 'AI_INFERRED' ? 'bg-purple-900/30 text-purple-400 border-purple-500/30' : 'bg-slate-800 text-slate-300 border-slate-600'}`}>
                            {evt.type}
                          </span>
                        </div>
                        <p className="text-sm text-slate-300 mb-3">{evt.desc}</p>
                        
                        <div className="flex justify-between items-center text-[10px] font-mono tracking-widest">
                          <span className="text-cyan-600">SRC: {evt.source}</span>
                          {!evt.reliable && <span className="text-amber-500 flex items-center gap-1"><Zap className="w-3 h-3" /> UNVERIFIED</span>}
                          {evt.anomaly && <span className="text-red-500 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> CONTRADICTION</span>}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
