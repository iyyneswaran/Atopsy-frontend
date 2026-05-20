import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, Video, ImageIcon, File, CheckCircle, Clock, Loader2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { evidenceService } from '../services/evidence.service';
import { aiService } from '../services/ai.service';
import { useAppStore } from '../store/appStore';
import { formatDistanceToNow } from 'date-fns';

export const EvidenceVault: React.FC = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  const { activeInvestigation, processingStatus } = useAppStore();
  const queryClient = useQueryClient();

  const { data: evidenceData, isLoading } = useQuery({
    queryKey: ['evidence', activeInvestigation?.id],
    queryFn: () => aiService.listEvidence(activeInvestigation!.id),
    enabled: !!activeInvestigation?.id,
    refetchInterval: processingStatus.isActive ? 2000 : false // Refetch more often if AI is processing
  });

  const uploadEvidence = useMutation({
    mutationFn: async (file: File) => {
      if (!activeInvestigation) throw new Error("No active case selected");
      return aiService.uploadEvidence(file, activeInvestigation.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['evidence', activeInvestigation?.id] });
      setIsUploading(false);
    },
    onError: () => {
      setIsUploading(false);
    }
  });

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (!activeInvestigation) return;
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      setIsUploading(true);
      uploadEvidence.mutate(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!activeInvestigation || !e.target.files?.length) return;
    setIsUploading(true);
    uploadEvidence.mutate(e.target.files[0]);
  };

  const evidenceList = evidenceData?.items || [];

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-wider text-cyan-50">EVIDENCE VAULT</h1>
          <p className="text-sm text-cyan-500/70 font-mono mt-1">
            SECURE UPLOAD & PROCESSING PIPELINE
            {activeInvestigation && ` // CASE: ${activeInvestigation.id.substring(0,8).toUpperCase()}`}
          </p>
        </div>
      </div>

      {!activeInvestigation ? (
        <div className="glass-panel p-12 text-center flex flex-col items-center justify-center">
          <AlertTriangle className="w-12 h-12 text-amber-500 mb-4" />
          <h2 className="text-xl font-bold text-slate-200">NO ACTIVE CASE SELECTED</h2>
          <p className="text-slate-500 font-mono text-sm mt-2">Initialize or select an active case from the Command Center to upload evidence.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-full min-h-[600px]">
          {/* Upload Zone */}
          <div className="xl:col-span-2 glass-panel p-8 flex flex-col relative overflow-hidden">
            {/* Decorative Corner Brackets */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-500/50"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-500/50"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-500/50"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-500/50"></div>

            <div 
              className={`flex-1 border-2 border-dashed rounded-lg flex flex-col items-center justify-center transition-all ${
                isDragging 
                  ? 'border-cyan-400 bg-cyan-950/20 shadow-[0_0_30px_rgba(6,182,212,0.2)]' 
                  : 'border-slate-700 bg-slate-900/30 hover:border-cyan-500/50 hover:bg-slate-800/50'
              }`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
            >
              {isUploading ? (
                <div className="flex flex-col items-center">
                  <Loader2 className="w-12 h-12 text-cyan-500 animate-spin mb-4" />
                  <p className="text-cyan-400 font-mono tracking-widest">TRANSMITTING FILE TO SECURE SERVER...</p>
                </div>
              ) : (
                <>
                  <div className="bg-slate-950 p-6 rounded-full border border-slate-800 mb-6 relative group cursor-pointer">
                    <div className="absolute inset-0 rounded-full border border-cyan-500/0 group-hover:border-cyan-500/50 animate-ping"></div>
                    <Upload className="w-10 h-10 text-cyan-500 group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-200 mb-2">Initialize Transfer Sequence</h3>
                  <p className="text-slate-500 font-mono text-sm mb-8 text-center max-w-md">
                    Drag and drop autopsy reports (PDF), CCTV footage (MP4), or forensic imagery (JPG/PNG).
                  </p>
                  
                  <div className="flex gap-4">
                    <label className="bg-cyan-600/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/50 px-6 py-2 rounded font-mono text-sm tracking-wider transition-all cursor-pointer">
                      BROWSE SECURE STORAGE
                      <input type="file" className="hidden" onChange={handleFileInput} />
                    </label>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Processing Pipeline */}
          <div className="glass-panel p-6 flex flex-col overflow-hidden">
            <h3 className="text-sm font-mono text-cyan-500 tracking-widest uppercase mb-6 flex items-center justify-between">
              <span className="flex items-center gap-2"><ActivityIcon /> Pipeline Status</span>
              {processingStatus.isActive && (
                <span className="text-[10px] bg-cyan-900/50 text-cyan-400 px-2 py-1 rounded border border-cyan-500/50 animate-pulse">
                  AI ACTIVE
                </span>
              )}
            </h3>

            <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2">
              {processingStatus.isActive && (
                <PipelineItem 
                  filename="[CURRENT INGESTION]" 
                  type="processing" 
                  status="processing" 
                  progress={processingStatus.progress} 
                  message={processingStatus.message} 
                />
              )}

              {isLoading ? (
                <div className="flex justify-center p-4"><Loader2 className="w-6 h-6 animate-spin text-slate-500" /></div>
              ) : evidenceList.length === 0 ? (
                <div className="text-center p-8 border border-dashed border-slate-800 rounded text-slate-500 font-mono text-xs">
                  NO EVIDENCE IN PIPELINE
                </div>
              ) : (
                evidenceList.map((ev: any) => (
                  <PipelineItem 
                    key={ev.id}
                    filename={ev.original_filename} 
                    type={ev.mime_type?.includes('pdf') ? 'report' : ev.mime_type?.includes('image') ? 'image' : 'video'} 
                    status={ev.status?.toLowerCase()} 
                    progress={100} 
                    message={`Added ${ev.created_at ? formatDistanceToNow(new Date(ev.created_at)) : 'just now'} ago`} 
                  />
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ActivityIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-500"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
);

const PipelineItem = ({ filename, type, status, progress, message }: any) => {
  const getIcon = () => {
    if (type === 'report') return <FileText className="w-4 h-4 text-cyan-400" />;
    if (type === 'video') return <Video className="w-4 h-4 text-purple-400" />;
    if (type === 'image') return <ImageIcon className="w-4 h-4 text-amber-400" />;
    return <File className="w-4 h-4 text-slate-400" />;
  };

  const getStatusColor = () => {
    if (status === 'processed' || status === 'completed') return 'text-emerald-400';
    if (status === 'processing') return 'text-cyan-400';
    if (status === 'failed') return 'text-red-400';
    return 'text-slate-500';
  };

  const isComplete = status === 'processed' || status === 'completed';

  return (
    <div className={`bg-slate-900/50 border rounded-lg p-4 transition-all ${status === 'processing' ? 'border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.1)]' : 'border-slate-800'}`}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-950 rounded border border-slate-800">
            {getIcon()}
          </div>
          <div className="max-w-[150px]">
            <div className="text-sm font-bold text-slate-200 truncate" title={filename}>{filename}</div>
            <div className={`text-[10px] font-mono mt-0.5 flex items-center gap-1 ${getStatusColor()}`}>
              {status === 'processing' && <Clock className="w-3 h-3 animate-spin-slow" />}
              {isComplete && <CheckCircle className="w-3 h-3" />}
              {status.toUpperCase()}
            </div>
          </div>
        </div>
        <span className="text-xs font-mono text-slate-400">{progress}%</span>
      </div>
      
      <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden mb-2">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className={`h-full ${isComplete ? 'bg-emerald-500' : status === 'failed' ? 'bg-red-500' : 'bg-cyan-500 relative'}`}
        >
          {status === 'processing' && (
            <div className="absolute inset-0 bg-white/20 animate-[shimmer_1s_infinite]"></div>
          )}
        </motion.div>
      </div>
      <p className="text-[10px] font-mono text-slate-500 truncate" title={message}>{message}</p>
    </div>
  );
};
