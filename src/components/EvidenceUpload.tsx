import React, { useState, useRef } from "react";
import {
  Upload,
  FileText,
  Camera,
  Smartphone,
  Activity,
  Microscope,
  X,
  CheckCircle2,
  AlertCircle,
  BrainCircuit,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FileUpload, Case } from "../types";

interface EvidenceUploadProps {
  activeCases?: Case[];
  selectedCaseId?: string | null;
  setSelectedCaseId?: (id: string) => void;
}

export default function EvidenceUpload({ activeCases = [], selectedCaseId, setSelectedCaseId }: EvidenceUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploads, setUploads] = useState<FileUpload[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("Autopsy Reports");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fileTypes = [
    { label: "Autopsy Reports", icon: FileText, color: "text-blue-400" },
    { label: "CCTV Logs", icon: Camera, color: "text-orange-400" },
    { label: "Crime Scene Images", icon: Camera, color: "text-purple-400" },
    { label: "Mobile Metadata", icon: Smartphone, color: "text-green-400" },
    { label: "Toxicology Reports", icon: Microscope, color: "text-cyan-400" },
    { label: "Witness Statements", icon: FileText, color: "text-yellow-400" },
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (!selectedCaseId) {
      alert("Please select a case first!");
      return;
    }
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      addFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedCaseId) {
      alert("Please select a case first!");
      return;
    }
    if (e.target.files) {
      addFiles(Array.from(e.target.files));
    }
  };

  const addFiles = (files: File[]) => {
    const newUploads: FileUpload[] = files.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: `[${selectedCategory}] ${file.name}`,
      type: file.type,
      size: (file.size / 1024 / 1024).toFixed(2) + " MB",
      progress: 0,
      status: "uploading",
    }));

    setUploads((prev) => [...prev, ...newUploads]);

    // Simulate progress
    newUploads.forEach((upload) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setUploads((prev) =>
            prev.map((u) =>
              u.id === upload.id
                ? { ...u, progress: 100, status: "completed" }
                : u,
            ),
          );
        } else {
          setUploads((prev) =>
            prev.map((u) => (u.id === upload.id ? { ...u, progress } : u)),
          );
        }
      }, 500);
    });
  };

  const removeUpload = (id: string) => {
    setUploads((prev) => prev.filter((u) => u.id !== id));
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowReport(true);
    }, 3000); // Fake analysis delay
  };

  const isUploadComplete = uploads.length > 0 && uploads.every(u => u.status === 'completed');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 px-1">
            Target Case
          </label>
          <select 
            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-neon-blue outline-none transition-colors appearance-none"
            value={selectedCaseId || ""}
            onChange={(e) => setSelectedCaseId && setSelectedCaseId(e.target.value)}
          >
            <option value="" disabled>-- Select a Case --</option>
            {activeCases.map(c => (
              <option key={c.id} value={c.id}>{c.title} ({c.id})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 px-1">
            Evidence Category
          </label>
          <select 
            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-neon-blue outline-none transition-colors appearance-none"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {fileTypes.map(ft => (
              <option key={ft.label} value={ft.label}>{ft.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => {
          if (!selectedCaseId) {
            alert("Please select a case first!");
            return;
          }
          fileInputRef.current?.click();
        }}
        className={`relative glass-card border-2 border-dashed py-12 flex flex-col items-center justify-center transition-all cursor-pointer group ${
          isDragging
            ? "border-neon-blue bg-neon-blue/5"
            : "border-white/10 hover:border-neon-blue/40"
        } ${!selectedCaseId ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileChange}
          multiple
        />
        <div className="bg-neon-blue/10 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
          <Upload className="w-8 h-8 text-neon-blue" />
        </div>
        <h3 className="text-xl font-semibold mb-2">
          Drop {selectedCategory.toLowerCase()} here
        </h3>
        <p className="text-gray-400 text-sm max-w-xs text-center mb-6">
          Support for PDF, JPG, PNG, JSON, and RAW forensic data formats.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full max-w-2xl px-6">
          {fileTypes.map((type, i) => (
            <div
              key={i}
              className={`flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg border ${selectedCategory === type.label ? 'border-neon-blue bg-neon-blue/10' : 'border-white/5 group-hover:border-white/10'} transition-all`}
            >
              <type.icon className={`w-4 h-4 ${type.color}`} />
              <span className="text-[10px] uppercase tracking-wider font-medium text-gray-400 whitespace-nowrap">
                {type.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {uploads.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <div className="flex justify-between items-end">
              <h4 className="text-sm font-medium text-gray-400 uppercase tracking-widest px-1">
                Processing Stream
              </h4>
              {isUploadComplete && (
                <button 
                  onClick={handleAnalyze} 
                  disabled={isAnalyzing}
                  className="btn-primary flex items-center gap-2"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Analyzing Data...
                    </>
                  ) : (
                    <>
                      <BrainCircuit size={18} />
                      Analyze Evidence
                    </>
                  )}
                </button>
              )}
            </div>

            {uploads.map((upload) => (
              <motion.div
                key={upload.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card flex items-center gap-4 py-3"
              >
                <div className="bg-white/5 p-2 rounded-lg">
                  <FileText className="text-neon-blue w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-medium truncate pr-4 text-white">
                      {upload.name}
                    </p>
                    <span className="text-[10px] text-gray-500 font-mono tracking-tighter uppercase">
                      {upload.size}
                    </span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${upload.progress}%` }}
                      className={`h-full ${upload.status === "completed" ? "bg-green-500" : "bg-neon-blue"}`}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  {upload.status === "completed" ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : upload.status === "error" ? (
                    <AlertCircle className="w-5 h-5 text-alert-red" />
                  ) : (
                    <div className="w-4 h-4 border-2 border-neon-blue border-t-transparent rounded-full animate-spin" />
                  )}
                  <button
                    onClick={() => removeUpload(upload.id)}
                    className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <X size={16} className="text-gray-500 hover:text-white" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final Summarized Report Modal */}
      {showReport && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-navy/90 backdrop-blur-md p-4">
          <div className="glass-card w-full max-w-3xl max-h-[85vh] overflow-y-auto border-neon-blue/50 shadow-[0_0_80px_rgba(14,165,233,0.15)] relative">
            <button
              onClick={() => setShowReport(false)}
              className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-neon-blue/20 p-4 rounded-xl border border-neon-blue/30">
                <BrainCircuit className="w-8 h-8 text-neon-blue" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">Final Summarized Intelligence Report</h2>
                <p className="text-sm text-neon-blue font-mono tracking-widest uppercase mt-1">Generated by Atopsy AI Engine</p>
              </div>
            </div>

            <div className="space-y-6 text-gray-300">
              <div className="bg-white/5 p-5 rounded-lg border border-white/10">
                <h3 className="text-lg font-bold text-white mb-3">Executive Summary</h3>
                <p className="text-sm leading-relaxed">
                  Based on the cross-analysis of {uploads.length} uploaded forensic artifacts, multiple high-probability correlations have been identified. Toxicology reports indicate the presence of synthetic neurotoxins, which perfectly aligns with timestamps found in the CCTV logs showing abnormal subject behavior. Mobile metadata confirms the subject was at the target location 12 minutes prior to the incident recorded in witness statements.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-alert-red/5 border border-alert-red/20 p-4 rounded-lg">
                  <h4 className="font-bold text-alert-red mb-2 text-sm uppercase tracking-wider">Critical Findings</h4>
                  <ul className="list-disc pl-4 text-sm space-y-2">
                    <li>Contradiction detected between Witness Statement A and CCTV timestamp 14:02:33.</li>
                    <li>Autopsy confirms COD matches trace elements found in Crime Scene Image #4.</li>
                    <li>Deleted messages recovered from Mobile Metadata point to a premeditated rendezvous.</li>
                  </ul>
                </div>
                <div className="bg-green-500/5 border border-green-500/20 p-4 rounded-lg">
                  <h4 className="font-bold text-green-500 mb-2 text-sm uppercase tracking-wider">Recommended Actions</h4>
                  <ul className="list-disc pl-4 text-sm space-y-2">
                    <li>Subpoena extended CCTV footage from neighboring block.</li>
                    <li>Re-interview Witness A regarding the 14:00-14:15 window.</li>
                    <li>Perform secondary spectrometry on the recovered crime scene material.</li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button onClick={() => setShowReport(false)} className="btn-primary">
                  Acknowledge & Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
