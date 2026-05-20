import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Terminal, Clock, Filter, Key, Database, Activity } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { aiService } from '../services/ai.service';
import { format } from 'date-fns';

export const AuditLogs: React.FC = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['audit-logs'],
    queryFn: () => aiService.getLogs(),
    refetchInterval: 5000 // Poll every 5s for new logs
  });

  const logs = data?.data || [];

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-wider text-cyan-50 flex items-center gap-3">
            <ShieldAlert className="w-6 h-6 text-amber-500" />
            FORENSIC AUDIT LOGS
          </h1>
          <p className="text-sm text-cyan-500/70 font-mono mt-1">
            IMMUTABLE ACTIVITY RECORD & PIPELINE TRACEABILITY
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-cyan-400 transition-colors">
            <Filter className="w-3 h-3" /> FILTER
          </button>
        </div>
      </div>

      <div className="glass-panel flex-1 flex flex-col overflow-hidden">
        <div className="bg-slate-900/50 p-3 border-b border-slate-700/50 flex items-center gap-4 text-xs font-mono text-slate-400 uppercase tracking-widest px-6">
          <div className="w-48">Timestamp</div>
          <div className="w-32">Action</div>
          <div className="w-48">Evidence ID</div>
          <div className="flex-1">Details</div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          {isLoading ? (
            <div className="flex justify-center p-8 text-cyan-500">
              <Terminal className="w-6 h-6 animate-pulse" />
            </div>
          ) : logs.length === 0 ? (
             <div className="text-center p-12 text-slate-500 font-mono text-sm border border-dashed border-slate-800 rounded-lg">
                NO AUDIT LOGS FOUND IN SYSTEM
             </div>
          ) : (
            logs.map((log: any, idx: number) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                key={log.id} 
                className="flex items-start gap-4 p-3 rounded bg-slate-950/40 border border-slate-800 hover:border-slate-600 transition-colors group"
              >
                <div className="w-48 text-xs font-mono text-slate-500 flex items-center gap-2">
                  <Clock className="w-3 h-3 text-slate-600" />
                  {format(new Date(log.created_at), 'yyyy-MM-dd HH:mm:ss')}
                </div>
                
                <div className="w-32">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border uppercase tracking-wider ${
                    log.action.includes('INGEST') ? 'bg-cyan-900/30 text-cyan-400 border-cyan-500/30' :
                    log.action.includes('NORMALIZE') ? 'bg-purple-900/30 text-purple-400 border-purple-500/30' :
                    log.action.includes('ERROR') ? 'bg-red-900/30 text-red-400 border-red-500/30' :
                    'bg-slate-800 text-slate-300 border-slate-600'
                  }`}>
                    {log.action}
                  </span>
                </div>
                
                <div className="w-48 flex items-center gap-1 text-xs font-mono text-slate-400">
                  <Key className="w-3 h-3 text-slate-600 opacity-50" />
                  <span className="truncate" title={log.evidence_file_id || 'N/A'}>
                    {log.evidence_file_id ? log.evidence_file_id.substring(0, 18) + '...' : 'SYSTEM'}
                  </span>
                </div>
                
                <div className="flex-1 flex flex-col gap-1">
                  <p className="text-sm text-slate-300 group-hover:text-cyan-100 transition-colors">
                    {log.detail}
                  </p>
                  {log.correlation_id && (
                    <div className="text-[10px] font-mono text-slate-600 flex items-center gap-1">
                      <Activity className="w-3 h-3" /> Trace: {log.correlation_id}
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
