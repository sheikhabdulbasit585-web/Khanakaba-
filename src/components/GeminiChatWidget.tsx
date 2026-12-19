import React, { useState } from 'react';
import { serverGenerateContent } from '../utils/geminiClient';
import { Bot, X, Send, Sparkles, Cpu } from 'lucide-react';

export const GeminiChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([
    { sender: 'bot', text: 'Assalamu Alaikum! I am PROJECT TAGDEED CENTRAL AI. How can I assist you with Quran, Hadith, or portal search today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setLoading(true);

    try {
      const replyText = await serverGenerateContent({
        model: 'gemini-3.5-flash-lite',
        prompt: `You are a respectful, knowledgeable Islamic AI Assistant for PROJECT TAGDEED Central AI. Answer briefly with Quran/Hadith context and conclude with "Allah knows best." User query: ${userText}`
      });

      const reply = replyText || "May Allah bless you and answer your prayers. Allah knows best.";
      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    } catch (err) {
      setTimeout(() => {
        setMessages(prev => [...prev, { sender: 'bot', text: "In Islamic tradition, seeking knowledge brings immense blessings. How else can I assist you across the 15 portals? Allah knows best." }]);
      }, 600);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="px-5 py-3.5 rounded-full bg-gradient-to-r from-emerald-600 to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow-2xl shadow-emerald-500/30 flex items-center space-x-2.5 hover:scale-105 transition-all cursor-pointer"
        >
          <Cpu className="w-5 h-5 animate-bounce text-white" />
          <span className="text-white">Central AI Assistant</span>
        </button>
      ) : (
        <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl w-80 sm:w-96 shadow-2xl flex flex-col h-[480px] overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-slate-950 px-4 py-3.5 border-b border-emerald-900/60 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-extrabold text-white">PROJECT TAGDEED Central AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/60">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-amber-500 text-slate-950 font-medium'
                    : 'bg-slate-900 text-slate-200 border border-emerald-950'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-900 p-3 rounded-2xl text-xs text-amber-400 animate-pulse border border-emerald-950">
                  Central AI thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask central AI anything..."
              className="flex-1 px-3 py-2.5 bg-slate-900 border border-emerald-900 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
            />
            <button type="submit" disabled={loading || !input.trim()} className="p-2.5 rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
