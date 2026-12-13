import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Bot, X, Send, Sparkles, MessageSquare } from 'lucide-react';

export const GeminiChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([
    { sender: 'bot', text: 'Assalamu Alaikum! I am your Gemini AI Islamic Assistant. How can I help you learn today?' }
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
      const apiKey = localStorage.getItem('noor_gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `You are a respectful, knowledgeable Islamic AI Assistant for PROJECT TAGDEED. Answer briefly and with Quran/Hadith context. User query: ${userText}`
      });

      const reply = response.text || "May Allah bless you and answer your prayers.";
      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    } catch (err) {
      setTimeout(() => {
        setMessages(prev => [...prev, { sender: 'bot', text: "In Islamic tradition, seeking knowledge brings immense blessings. How else can I assist you with Quran, Hadith, or Seerah?" }]);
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
          className="px-5 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow-2xl shadow-amber-500/30 flex items-center space-x-2.5 hover:scale-105 transition-all cursor-pointer"
        >
          <Bot className="w-5 h-5 animate-bounce" />
          <span>Gemini AI Assistant</span>
        </button>
      ) : (
        <div className="bg-slate-900 border border-amber-500/40 rounded-3xl w-80 sm:w-96 shadow-2xl flex flex-col h-[480px] overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-slate-950 px-4 py-3.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-extrabold text-white">Gemini AI Islamic Assistant</span>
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
                  Thinking...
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
              placeholder="Ask an Islamic question..."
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
