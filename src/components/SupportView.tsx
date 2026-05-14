import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, Sparkles, MessageSquare, Info } from 'lucide-react';
import { getHRPolicysResponse } from '../services/aiService';
import { HR_POLICY_CONTEXT } from '../constants';
import { ChatMessage } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function SupportView() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'assistant', content: "Hello! I'm Nexus, your AI HR Assistant. I can help with PTO, benefits, remote work policy, and more. How can I assist you today?", timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const aiResponse = await getHRPolicysResponse(input, HR_POLICY_CONTEXT);
    
    const botMsg: ChatMessage = { 
      id: (Date.now() + 1).toString(), 
      role: 'assistant', 
      content: aiResponse, 
      timestamp: new Date() 
    };
    
    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden max-w-5xl mx-auto ring-1 ring-slate-100">
      <div className="p-4 border-b border-slate-200 bg-white flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white shadow-md">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-900 leading-tight uppercase tracking-tight">Support Node A-1</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full status-pulse"></div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Operational • Policy Expert</span>
            </div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-100 rounded border border-slate-200 text-slate-500 hover:bg-slate-200 transition-colors cursor-help">
          <Info size={12} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Policy Guide</span>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 scroll-smooth grid-pattern"
      >
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded shrink-0 border shadow-sm flex items-center justify-center ${
                  message.role === 'user' ? 'bg-white border-slate-200 text-slate-400' : 'bg-sky-600 border-sky-700 text-white'
                }`}>
                  {message.role === 'user' ? <User size={14} /> : <Sparkles size={14} />}
                </div>
                <div className="space-y-1">
                  <div className={`p-4 rounded-xl text-xs font-medium leading-relaxed shadow-sm ${
                    message.role === 'user' 
                    ? 'bg-slate-900 text-white rounded-tr-none' 
                    : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                  }`}>
                    {message.content}
                  </div>
                  <p className={`text-[9px] text-slate-400 font-bold uppercase tracking-widest ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded bg-sky-600 flex items-center justify-center text-white shrink-0">
                <Loader2 size={14} className="animate-spin" />
              </div>
              <div className="bg-white border border-slate-200 p-3 rounded-xl rounded-tl-none shadow-sm flex gap-1 items-center">
                <span className="w-1 h-1 bg-slate-300 rounded-full animate-bounce"></span>
                <span className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-200">
        <div className="flex items-end gap-3 max-w-4xl mx-auto">
          <div className="flex-1 relative">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Query the HR knowledge base..."
              className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-sky-500 focus:bg-white transition-all text-xs font-semibold resize-none scrollbar-hide"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-2 bottom-2 p-1.5 bg-sky-600 text-white rounded-md hover:bg-sky-700 transition-all disabled:opacity-40 shadow shadow-sky-100"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
        <p className="text-[9px] text-center text-slate-400 mt-3 font-bold uppercase tracking-widest">
          Autonomous Portal AURA-2 • SECURE PII HANDLING ACTIVE
        </p>
      </div>
    </div>
  );
}
