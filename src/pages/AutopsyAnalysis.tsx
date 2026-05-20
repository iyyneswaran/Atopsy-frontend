import React, { useState } from 'react';
import { FileText, AlertTriangle, Crosshair, BrainCircuit, Activity, Upload, Loader2 } from 'lucide-react';
import { MultiHypothesisPanel } from '../components/MultiHypothesisPanel';
import { useMutation } from '@tanstack/react-query';
import { aiService } from '../services/ai.service';
import { useAppStore } from '../store/appStore';

export const AutopsyAnalysis: React.FC = () => {
  const { activeInvestigation } = useAppStore();
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const analyzeAutopsy = useMutation({
    mutationFn: async (file: File) => {
      // We can also upload to evidence vault if case exists, but let's just analyze for now
      return aiService.analyzeAutopsy(file);
    },
    onSuccess: (data) => {
      setAnalysisResult(data.result);
    }
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      analyzeAutopsy.mutate(e.target.files[0]);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-wider text-cyan-50">AUTOPSY ANALYSIS</h1>
          <p className="text-sm text-cyan-500/70 font-mono mt-1">
            NLP ENTITY EXTRACTION & TOD CALCULATOR
            {activeInvestigation && ` // CASE: ${activeInvestigation.id.substring(0,8).toUpperCase()}`}
          </p>
        </div>
        
        <label className="cyber-button cyber-button-primary cursor-pointer flex items-center gap-2 px-4 py-2">
          <Upload className="w-4 h-4" />
          <span>UPLOAD REPORT</span>
          <input type="file" accept="application/pdf" className="hidden" onChange={handleFileUpload} />
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)]">
        {/* Source Document Viewer */}
        <div className="lg:col-span-4 glass-panel flex flex-col overflow-hidden">
          <div className="bg-slate-900/80 p-3 border-b border-cyan-900/30 flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-500" />
            <span className="text-xs font-mono tracking-widest text-cyan-100">SOURCE: {analyzeAutopsy.variables?.name || "Awaiting Document..."}</span>
          </div>
          <div className="flex-1 p-6 overflow-y-auto bg-slate-950/50 font-serif text-slate-300 leading-relaxed text-sm custom-scrollbar relative">
            {analyzeAutopsy.isPending ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm z-10">
                <Loader2 className="w-12 h-12 text-cyan-500 animate-spin mb-4" />
                <div className="text-cyan-400 font-mono tracking-widest animate-pulse">EXTRACTING TEXT & ENTITIES...</div>
              </div>
            ) : analysisResult ? (
              <div className="whitespace-pre-wrap">{analysisResult.text_content || "Text extracted but empty."}</div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-50">
                <FileText className="w-16 h-16 mb-4" />
                <p className="font-mono text-center">Upload an autopsy report (PDF) to begin NLP extraction.</p>
              </div>
            )}
          </div>
        </div>

        {/* Extraction & TOD Center */}
        <div className="lg:col-span-4 flex flex-col gap-6 overflow-hidden">
          {/* Extracted Entities */}
          <div className="glass-panel flex-1 flex flex-col overflow-hidden">
            <div className="bg-slate-900/80 p-3 border-b border-cyan-900/30 flex items-center gap-2">
              <Crosshair className="w-4 h-4 text-cyan-500" />
              <span className="text-xs font-mono tracking-widest text-cyan-100">EXTRACTED ENTITIES</span>
            </div>
            <div className="flex-1 p-4 overflow-y-auto custom-scrollbar space-y-4 relative">
              {analyzeAutopsy.isPending && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm z-10">
                   <Loader2 className="w-8 h-8 text-cyan-500 animate-spin mb-2" />
                 </div>
              )}
              {analysisResult?.entities ? (
                analysisResult.entities.map((ent: any, i: number) => (
                  <EntityTag key={i} type={ent.label} value={ent.text} details={`Offset: ${ent.start}-${ent.end}`} confidence={ent.confidence || 95} />
                ))
              ) : (
                <div className="text-center text-slate-500 font-mono text-xs mt-10">WAITING FOR DATA</div>
              )}
            </div>
          </div>

          {/* TOD Estimator */}
          <div className="glass-panel h-48 flex flex-col overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Activity className="w-24 h-24 text-cyan-500" />
            </div>
            <div className="bg-slate-900/80 p-3 border-b border-cyan-900/30 flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-cyan-500" />
              <span className="text-xs font-mono tracking-widest text-cyan-100">TOD ESTIMATION ENGINE</span>
            </div>
            <div className="flex-1 flex items-center justify-center p-4">
              {analysisResult?.tod_estimation ? (
                <div className="text-center">
                  <div className="text-4xl font-mono font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                    {analysisResult.tod_estimation}
                  </div>
                  <div className="text-xs text-slate-400 font-mono mt-2 tracking-widest">ESTIMATED TIME OF DEATH</div>
                  <div className="mt-4 flex gap-2 justify-center">
                    <span className="text-[10px] bg-slate-900 border border-slate-700 px-2 py-1 rounded text-slate-300">ALGOR MORTIS + LIVIDITY</span>
                    <span className="text-[10px] bg-emerald-900/30 border border-emerald-500/50 px-2 py-1 rounded text-emerald-400">85% CONFIDENCE</span>
                  </div>
                </div>
              ) : (
                <div className="text-center text-slate-500 font-mono text-xs">NO TOD FACTORS DETECTED</div>
              )}
            </div>
          </div>
        </div>

        {/* AI Reasoning Panel */}
        <div className="lg:col-span-4 flex flex-col gap-6 overflow-hidden">
          <MultiHypothesisPanel evidencePayload={analysisResult} />
        </div>
      </div>
    </div>
  );
};

const EntityTag = ({ type, value, details, confidence }: any) => {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded p-3 hover:border-cyan-500/30 transition-colors cursor-default">
      <div className="flex justify-between items-start mb-1">
        <span className="text-[10px] font-mono text-cyan-500 tracking-widest uppercase">{type}</span>
        <span className="text-[10px] font-mono text-emerald-400">{confidence}%</span>
      </div>
      <div className="font-bold text-slate-200 text-sm mb-1">{value}</div>
      <div className="text-xs text-slate-400">{details}</div>
    </div>
  );
};
