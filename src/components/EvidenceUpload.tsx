import React, { useState, useRef } from 'react';
import { Upload, FileText, Camera, Smartphone, Activity, Microscope, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FileUpload } from '../types';

export default function EvidenceUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploads, setUploads] = useState<FileUpload[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fileTypes = [
    { label: 'Autopsy Reports', icon: FileText, color: 'text-blue-400' },
    { label: 'CCTV Logs', icon: Camera, color: 'text-orange-400' },
    { label: 'Crime Scene Images', icon: Camera, color: 'text-purple-400' },
    { label: 'Mobile Metadata', icon: Smartphone, color: 'text-green-400' },
    { label: 'Toxicology Reports', icon: Microscope, color: 'text-cyan-400' },
    { label: 'Witness Statements', icon: FileText, color: 'text-yellow-400' },
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      addFiles(Array.from(e.dataTransfer.files));
    }
  };

  const addFiles = (files: File[]) => {
    const newUploads: FileUpload[] = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
      progress: 0,
      status: 'uploading'
    }));

    setUploads(prev => [...prev, ...newUploads]);

    // Simulate progress
    newUploads.forEach(upload => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setUploads(prev => 
            prev.map(u => u.id === upload.id ? { ...u, progress: 100, status: 'completed' } : u)
          );
        } else {
          setUploads(prev => 
            prev.map(u => u.id === upload.id ? { ...u, progress } : u)
          );
        }
      }, 500);
    });
  };

  const removeUpload = (id: string) => {
    setUploads(prev => prev.filter(u => u.id !== id));
  };

  return (
    <div className="space-y-6">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative glass-card border-2 border-dashed py-12 flex flex-col items-center justify-center transition-all cursor-pointer group ${
          isDragging ? 'border-neon-blue bg-neon-blue/5' : 'border-white/10 hover:border-neon-blue/40'
        }`}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))}
          multiple
        />
        <div className="bg-neon-blue/10 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
          <Upload className="w-8 h-8 text-neon-blue" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Drop forensic evidence here</h3>
        <p className="text-gray-400 text-sm max-w-xs text-center mb-6">
          Support for PDF, JPG, PNG, JSON, and RAW forensic data formats.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full max-w-2xl px-6">
          {fileTypes.map((type, i) => (
            <div key={i} className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg border border-white/5 group-hover:border-white/10 transition-all">
              <type.icon className={`w-4 h-4 ${type.color}`} />
              <span className="text-xs uppercase tracking-wider font-medium text-gray-400">{type.label}</span>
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
            <h4 className="text-sm font-medium text-gray-400 uppercase tracking-widest px-1">Processing Stream</h4>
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
                    <p className="text-sm font-medium truncate pr-4">{upload.name}</p>
                    <span className="text-[10px] text-gray-500 font-mono tracking-tighter uppercase">{upload.size}</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${upload.progress}%` }}
                      className={`h-full ${upload.status === 'completed' ? 'bg-green-500' : 'bg-neon-blue'}`}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  {upload.status === 'completed' ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : upload.status === 'error' ? (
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
    </div>
  );
}
