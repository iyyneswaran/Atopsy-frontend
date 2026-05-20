import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, XCircle, BrainCircuit, Loader2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { aiService } from '../services/ai.service';
import { useAppStore } from '../store/appStore';

interface Hypothesis {
  hypothesis_type: string;
  confidence_score: number;
  explanation: string;
  supporting_evidence: string[];
  contradicting_evidence: string[];
  missing_evidence_needed?: string[];
}

interface Props {
  evidencePayload?: any; // We can pass specific evidence if we want to contextualize
}

export const MultiHypothesisPanel: React.FC<Props> = ({ evidencePayload }) => {
  const { activeInvestigation } = useAppStore();

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['hypotheses', activeInvestigation?.id, evidencePayload],
    queryFn: async () => {
      // Create a payload for the reasoning engine
      const payload = {
        case_id: activeInvestigation?.id,
        context: evidencePayload || "General investigation state"
      };
      const res = await aiService.generateHypotheses(payload);
      return res.result; // This is the array of hypotheses from the backend
    },
    enabled: !!activeInvestigation?.id && !!evidencePayload,
  });

  const hypotheses: Hypothesis[] = data || [];

  return (
    <div className="glass-panel p-6 h-full flex flex-col gap-6">
      <div className="flex items-center gap-3 border-b border-slate-700/50 pb-4">
        <BrainCircuit className="w-6 h-6 text-emerald-400" />
        <h2 className="text-xl font-mono text-slate-100 tracking-wide uppercase">AI Multi-Hypothesis Reasoning</h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 pr-2 relative">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm z-10">
            <Loader2 className="w-10 h-10 text-emerald-500 animate-spin mb-4" />
            <div className="text-emerald-400 font-mono tracking-widest animate-pulse">GENERATING VECTORS...</div>
          </div>
        )}
        
        {!isLoading && hypotheses.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-50">
            <BrainCircuit className="w-16 h-16 mb-4" />
            <p className="font-mono text-center">Waiting for evidence payload to generate hypotheses.</p>
          </div>
        )}

        {hypotheses.map((hyp, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`border rounded-lg p-4 bg-slate-950/50 ${
              index === 0 ? 'border-emerald-500/30' : 'border-slate-700/50'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-200">{hyp.hypothesis_type}</h3>
                <p className="text-sm text-slate-400 mt-1">{hyp.explanation}</p>
              </div>
              <div className="flex flex-col items-end">
                <span className={`text-2xl font-mono font-bold ${
                  hyp.confidence_score > 0.7 ? 'text-emerald-400' : 'text-amber-400'
                }`}>
                  {(hyp.confidence_score * 100).toFixed(1)}%
                </span>
                <span className="text-xs text-slate-500 uppercase tracking-wider">Confidence</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-slate-800 rounded-full mb-6 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${hyp.confidence_score * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`h-full ${hyp.confidence_score > 0.7 ? 'bg-emerald-500' : 'bg-amber-500'}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Supporting Evidence
                </div>
                <ul className="space-y-1">
                  {(hyp.supporting_evidence || []).map((ev, i) => (
                    <li key={i} className="text-slate-300 bg-slate-800/40 px-2 py-1 rounded border border-slate-700/50 font-mono text-xs truncate">
                      {ev}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-medium">
                  <XCircle className="w-4 h-4" /> Contradicting
                </div>
                <ul className="space-y-1">
                  {(hyp.contradicting_evidence || []).map((ev, i) => (
                    <li key={i} className="text-slate-300 bg-slate-800/40 px-2 py-1 rounded border border-slate-700/50 font-mono text-xs truncate">
                      {ev}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="pt-4 border-t border-slate-700/50 flex items-center justify-between text-sm text-slate-400">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <span>Requires Human Investigator Validation</span>
        </div>
        <button 
          onClick={() => refetch()}
          disabled={!activeInvestigation || !evidencePayload || isLoading}
          className="cyber-button cyber-button-primary text-xs py-1.5 px-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Generate New Vectors
        </button>
      </div>
    </div>
  );
};
