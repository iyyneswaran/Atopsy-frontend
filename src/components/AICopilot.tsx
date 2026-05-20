import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Terminal, Loader2, Maximize2, Minimize2, Cpu, FileText } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { aiService } from '../services/ai.service';
import { useAppStore } from '../store/appStore';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: string[];
}

export const AICopilot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Atopsy Intelligence Copilot initialized. I have loaded all forensic evidence and metadata for the current case. How can I assist your investigation?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const { activeInvestigation, processingStatus } = useAppStore();

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const history = messages.filter(m => m.id !== '1').map(m => ({ role: m.role, content: m.content }));
      const response = await aiService.copilotChat({
        case_id: activeInvestigation?.id || 'default',
        query: input,
        history: history
      });

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.success ? response.answer : response.error || 'Failed to communicate with reasoning engine.',
        citations: response.success ? response.cited_evidence : []
      };
      setMessages(prev => [...prev, aiResponse]);
    } catch (error: any) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: `Error: ${error.message}`
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <motion.div 
      initial={false}
      animate={{ 
        height: isExpanded ? 'calc(100vh - 100px)' : '450px',
        width: isExpanded ? '800px' : '400px'
      }}
      className="glass-panel flex flex-col fixed bottom-6 right-6 shadow-2xl shadow-cyan-900/20 z-50 border border-cyan-900/50"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-slate-700/50 bg-slate-900/80">
        <div className="flex items-center gap-2 text-cyan-400">
          <Cpu className="w-5 h-5 animate-pulse" />
          <span className="font-mono text-sm tracking-wider font-semibold">ATOPSY COPILOT // RAG LINKED</span>
        </div>
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-slate-400 hover:text-cyan-400 transition-colors"
        >
          {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Global Processing Status Indicator */}
      {processingStatus?.isActive && (
        <div className="bg-cyan-900/40 border-b border-cyan-800/50 px-3 py-2 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2 text-cyan-300">
            <Loader2 className="w-3 h-3 animate-spin" />
            <span>{processingStatus.stage}: {processingStatus.message}</span>
          </div>
          <span className="text-cyan-400 font-bold">{processingStatus.progress}%</span>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-sm custom-scrollbar">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className={`max-w-[85%] rounded-lg p-3 ${
                msg.role === 'user' 
                  ? 'bg-cyan-600/20 border border-cyan-500/30 text-cyan-50' 
                  : 'bg-slate-800/60 border border-slate-700 text-slate-300'
              }`}>
                {msg.role === 'assistant' ? (
                  <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-slate-900/50">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                ) : (
                  msg.content
                )}
                
                {msg.citations && (
                  <div className="mt-3 flex flex-wrap gap-2 pt-2 border-t border-slate-700/50">
                    {msg.citations.map((cite, idx) => (
                      <span key={idx} className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-amber-400/80 bg-amber-400/10 px-2 py-1 rounded border border-amber-400/20">
                        <FileText className="w-3 h-3" /> {cite}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start">
            <div className="bg-slate-800/60 border border-slate-700 rounded-lg p-3 text-cyan-400 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="font-mono text-xs">Querying knowledge graph...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-slate-700/50 bg-slate-900/80">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="relative flex items-center"
        >
          <Terminal className="absolute left-3 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Command Atopsy AI..."
            className="w-full bg-slate-950/80 border border-slate-700/50 rounded-lg pl-10 pr-12 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-500/50 font-mono text-sm placeholder-slate-600 transition-colors"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="absolute right-2 p-1.5 rounded-md text-slate-400 hover:text-cyan-400 disabled:opacity-50 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </motion.div>
  );
};
