import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, FolderOpen, AlertTriangle, Users, Calendar, Plus, X, Loader2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { investigationService } from '../services/investigation.service';
import { useAppStore, Investigation } from '../store/appStore';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

export const Cases: React.FC = () => {
  const [isCreateModalOpen, setModalOpen] = useState(false);
  const [newCaseTitle, setNewCaseTitle] = useState('');
  const [newCaseDesc, setNewCaseDesc] = useState('');
  const [newCasePriority, setNewCasePriority] = useState('MEDIUM');
  
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { setActiveInvestigation, activeInvestigation } = useAppStore();

  const { data, isLoading } = useQuery({
    queryKey: ['investigations'],
    queryFn: investigationService.list
  });

  const createCase = useMutation({
    mutationFn: (data: any) => investigationService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['investigations'] });
      setModalOpen(false);
      setNewCaseTitle('');
      setNewCaseDesc('');
    }
  });

  const handleOpenCase = (investigation: Investigation) => {
    setActiveInvestigation(investigation);
    navigate('/dashboard');
  };

  const cases: Investigation[] = data?.data || [];

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-wider text-cyan-50">ACTIVE CASES</h1>
          <p className="text-sm text-cyan-500/70 font-mono mt-1">FORENSIC WORKSPACE // {cases.length} CASES LOADED</p>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="bg-cyan-600/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/50 px-4 py-2 rounded-md font-mono text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> INITIALIZE NEW CASE
        </button>
      </div>

      <div className="flex gap-4 items-center p-4 bg-slate-900/50 border border-slate-800 rounded-lg backdrop-blur-sm">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search by ID, title, or metadata..." 
            className="w-full bg-slate-950 border border-slate-700 rounded-md py-2 pl-10 pr-4 text-sm font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 bg-slate-800 border border-slate-700 px-4 py-2 rounded-md hover:bg-slate-700 transition-colors text-sm font-mono text-slate-300">
          <Filter className="w-4 h-4" /> FILTERS
        </button>
      </div>

      {isLoading ? (
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-cyan-500" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={c.id}
              className={`glass-panel p-6 group cursor-pointer transition-colors relative overflow-hidden ${
                activeInvestigation?.id === c.id ? 'border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.2)]' : 'hover:border-cyan-500/50'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent -translate-y-full group-hover:animate-[scan_2s_ease-in-out_infinite]" />
              
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-mono text-cyan-500 bg-cyan-950/50 px-2 py-1 rounded border border-cyan-900/50 max-w-[120px] truncate">
                  {c.id.substring(0, 8).toUpperCase()}
                </span>
                <span className={`text-[10px] font-mono px-2 py-1 rounded border ${c.priority === 'CRITICAL' ? 'bg-red-950/50 text-red-400 border-red-900/50 animate-pulse' : c.priority === 'HIGH' ? 'bg-orange-950/50 text-orange-400 border-orange-900/50' : 'bg-slate-800 text-slate-300 border-slate-700'}`}>
                  {c.priority}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-cyan-300 transition-colors truncate">{c.title}</h3>
              <p className="text-xs text-slate-500 mb-4 line-clamp-2">{c.description || 'No description provided.'}</p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-2"><Calendar className="w-3 h-3 text-cyan-600" /> Updated:</span>
                  <span className="text-slate-300">{formatDistanceToNow(new Date(c.updatedAt))} ago</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-2"><AlertTriangle className="w-3 h-3 text-red-500/70" /> Status:</span>
                  <span className="text-emerald-400 font-bold">{c.status}</span>
                </div>
              </div>

              <button 
                onClick={() => handleOpenCase(c)}
                className={`w-full py-2 border text-xs font-mono tracking-widest rounded transition-all flex items-center justify-center gap-2 ${
                  activeInvestigation?.id === c.id 
                    ? 'bg-cyan-900 border-cyan-500 text-cyan-50' 
                    : 'bg-slate-900 border-slate-700 hover:border-cyan-500/50 text-slate-300 group-hover:bg-cyan-950/30'
                }`}
              >
                <FolderOpen className="w-4 h-4" /> {activeInvestigation?.id === c.id ? 'ACTIVE WORKSPACE' : 'ACCESS WORKSPACE'}
              </button>
            </motion.div>
          ))}
          {cases.length === 0 && (
            <div className="col-span-full p-12 text-center text-slate-500 font-mono border border-dashed border-slate-800 rounded-lg">
              NO ACTIVE CASES FOUND IN DATABASE.
            </div>
          )}
        </div>
      )}

      {/* Create Case Modal */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)] rounded-lg w-full max-w-lg overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950">
                <h3 className="text-lg font-bold text-cyan-50 flex items-center gap-2">
                  <Plus className="w-5 h-5 text-cyan-500" /> INITIALIZE INVESTIGATION
                </h3>
                <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-2">Case Title</label>
                  <input 
                    type="text" 
                    value={newCaseTitle}
                    onChange={e => setNewCaseTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-sm font-mono text-cyan-100 focus:border-cyan-400 outline-none transition-all"
                    placeholder="Operation Ghost"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-2">Priority Level</label>
                  <select 
                    value={newCasePriority}
                    onChange={e => setNewCasePriority(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-sm font-mono text-cyan-100 focus:border-cyan-400 outline-none transition-all appearance-none"
                  >
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                    <option value="CRITICAL">CRITICAL</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-2">Description</label>
                  <textarea 
                    value={newCaseDesc}
                    onChange={e => setNewCaseDesc(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-sm font-mono text-cyan-100 focus:border-cyan-400 outline-none transition-all h-24 resize-none"
                    placeholder="Initial details..."
                  ></textarea>
                </div>
                <button 
                  onClick={() => createCase.mutate({ title: newCaseTitle, description: newCaseDesc, priority: newCasePriority })}
                  disabled={!newCaseTitle || createCase.isPending}
                  className="w-full py-3 bg-cyan-950 hover:bg-cyan-900 text-cyan-400 border border-cyan-500 font-mono text-sm tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)] disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                  {createCase.isPending ? 'INITIALIZING...' : 'CONFIRM INITIALIZATION'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
