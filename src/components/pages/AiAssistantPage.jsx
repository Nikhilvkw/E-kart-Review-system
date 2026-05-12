import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { generateInsight } from '../../services/generativeAiService';

export default function AiAssistantPage() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I am your HydroSense Intelligence Assistant. I can explain risk scores, analyze sentiment, or summarize data. Try asking "Why is risk high?" or "Analyze sentiment."' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endOfMessagesRef = useRef(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    // Naive NLP for simulation purposes
    let contextType = 'general';
    const lowerMsg = userMsg.toLowerCase();
    let dataContext = {};

    if (lowerMsg.includes('risk') || lowerMsg.includes('high')) {
      contextType = 'risk';
      dataContext = { riskScore: 85 };
    } else if (lowerMsg.includes('sentiment') || lowerMsg.includes('feedback')) {
      contextType = 'sentiment';
      dataContext = { sentiment: lowerMsg.includes('negative') ? 'negative' : 'positive' };
    } else if (lowerMsg.includes('route') || lowerMsg.includes('optimi')) {
      contextType = 'optimization';
    }

    const aiResponse = await generateInsight(contextType, dataContext);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-[calc(100vh-120px)] flex flex-col">
      <div className="mb-4">
        <h1 className="text-3xl font-bold mb-2">Explainable AI (XAI)</h1>
        <p className="text-muted">Translating complex Soft Computing metrics into actionable natural language.</p>
      </div>

      <div className="glass-card flex-1 flex flex-col overflow-hidden relative">
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-blue-500' : 'bg-cyan-600'}`}>
                {msg.role === 'user' ? <User size={20} className="text-white" /> : <Bot size={20} className="text-white" />}
              </div>
              <div className={`p-4 rounded-2xl max-w-[80%] ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white/10 border border-white/20 rounded-tl-none'}`}>
                <p className="leading-relaxed">{msg.text}</p>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-cyan-600 flex items-center justify-center shrink-0">
                <Bot size={20} className="text-white" />
              </div>
              <div className="p-4 rounded-2xl bg-white/10 border border-white/20 rounded-tl-none flex items-center gap-2">
                <Loader2 size={16} className="animate-spin text-cyan-400" />
                <span className="text-muted text-sm">Processing neural patterns...</span>
              </div>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>

        <div className="p-4 border-t border-white/10 bg-black/20">
          <form onSubmit={handleSend} className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask the AI about risk scores, sentiment analysis, or resource optimization..."
              className="w-full bg-white/5 border border-white/20 rounded-full py-4 pl-6 pr-16 text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all shadow-inner"
            />
            <button 
              type="submit" 
              disabled={!input.trim() || isTyping}
              className="absolute right-2 top-2 bottom-2 bg-cyan-500 hover:bg-cyan-400 text-white rounded-full w-12 flex items-center justify-center transition-colors disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
