import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Sparkles, 
  BrainCircuit, 
  Paperclip, 
  Bot, 
  User, 
  ChevronRight,
  ShieldCheck,
  Search,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { streamCopilot } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AICopilot() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: "Hello Investigator. I am AIVENTRA Copilot. I have access to current case files and evidence databases. How can I assist with your investigation today?" 
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestedQueries = [
    "Identify timeline gaps for Case CAS-2024-88A",
    "Cross-reference CCTV logs with GPS pings",
    "Summarize toxicological findings for the victim",
    "Check for anomalies in mobile metadata"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      let assistantContent = '';
      const stream = streamCopilot(text);
      
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      for await (const chunk of stream) {
        assistantContent += chunk;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = {
            ...newMessages[newMessages.length - 1],
            content: assistantContent
          };
          return newMessages;
        });
      }
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Error: I'm having trouble connecting to the forensic analysis nodes. Please verify your system configuration." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-5xl mx-auto border border-white/5 rounded-2xl bg-navy/50 overflow-hidden">
      {/* Copilot Header */}
      <div className="px-6 py-4 border-b border-white/5 bg-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-neon-blue/20 p-2 rounded-lg">
            <BrainCircuit className="text-neon-blue w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">AI Forensic Copilot</h3>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Neural Engine v3.1 | Online</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400">
            <RefreshCw size={18} />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400">
            <Search size={18} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide"
      >
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-1 ${
                msg.role === 'user' ? 'bg-white/10 border border-white/10' : 'bg-neon-blue/20 border border-neon-blue/30'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} className="text-neon-blue" />}
              </div>
              <div className={`glass-card !bg-opacity-20 !px-4 !py-3 ${
                msg.role === 'user' ? '!bg-white/5 border border-white/5' : 'bg-neon-blue/5 border border-neon-blue/10 shadow-[0_0_20px_rgba(14,165,233,0.05)]'
              }`}>
                <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-navy prose-code:text-neon-blue">
                   <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-4 max-w-[85%]">
              <div className="w-8 h-8 rounded-lg bg-neon-blue/20 border border-neon-blue/30 flex items-center justify-center shrink-0">
                <Bot size={16} className="text-neon-blue" />
              </div>
              <div className="glass-card !bg-opacity-20 !px-4 !py-3 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-blue animate-bounce [animation-delay:-0.3s]" />
                <div className="w-1.5 h-1.5 rounded-full bg-neon-blue animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1.5 h-1.5 rounded-full bg-neon-blue animate-bounce" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 border-t border-white/5 space-y-4">
        {/* Suggested Queries */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {suggestedQueries.map((query, i) => (
            <button
              key={i}
              onClick={() => handleSend(query)}
              className="whitespace-nowrap px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs text-gray-400 hover:text-white transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles size={12} className="text-neon-blue" />
              {query}
            </button>
          ))}
        </div>

        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask AI Copilot about investigations, cross-reference evidence, or generate summaries..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-4 pr-32 text-sm focus:outline-none focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/50 transition-all placeholder:text-gray-600 resize-none h-24"
          />
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-500">
              <Paperclip size={18} />
            </button>
            <button 
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className="bg-neon-blue hover:bg-neon-blue-light disabled:opacity-50 disabled:cursor-not-allowed text-white p-2.5 rounded-lg transition-all"
            >
              <Send size={18} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-[10px] text-gray-600 uppercase tracking-widest font-mono">
           <ShieldCheck size={12} />
           All AI analysis is performed in a sandbox environment and validated by forensic signatures.
        </div>
      </div>
    </div>
  );
}
