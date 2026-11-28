import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Bot, Send, User, Sparkles, RefreshCw, BookOpen, ShieldCheck, HelpCircle, MessageSquare } from 'lucide-react';
import { PortalId } from '../types';

interface Message {
  role: 'user' | 'model';
  content: string;
}

interface GeminiChatPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const GeminiChatPortal: React.FC<GeminiChatPortalProps> = ({ setCurrentPortal }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: 'Assalamu Alaikum! I am your AI Islamic Scholar and Spiritual Assistant, powered by Gemini. I am here to help answer your questions regarding the Holy Quran, Sahih Hadith, Fiqh rulings, Hisnul Muslim supplications, and spiritual reflection with authenticity and clarity.'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<string>('gemini-2.5-flash');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const promptSuggestions = [
    'What is the spiritual significance of Ayat al-Kursi?',
    'How is Zakat calculated on gold and savings in Islam?',
    'What are the correct steps and etiquette of performing Umrah?',
    'Can you share authentic morning and evening azkar from Hisnul Muslim?'
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const msgText = textToSend || inputMessage;
    if (!msgText.trim() || isLoading) return;

    setInputMessage('');
    const newMessages: Message[] = [...messages, { role: 'user', content: msgText.trim() }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI();
      
      const chatHistory = newMessages.slice(0, -1).map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));

      const chat = ai.chats.create({
        model: selectedModel,
        history: chatHistory,
        config: {
          systemInstruction: 'You are an expert, respectful, wise, and authentic Islamic scholar and spiritual assistant. Provide well-researched answers citing Quranic verses, Sahih Hadiths, and classical jurisprudence with absolute reverence, authenticity, and clarity.',
          temperature: 0.7,
        }
      });

      const result = await chat.sendMessage({ message: msgText.trim() });
      const responseText = result.text || 'Alhamdulillah, I have received your query. Please let me know how else I can assist your spiritual journey.';

      setMessages(prev => [...prev, { role: 'model', content: responseText }]);
    } catch (error) {
      console.error('Gemini Chat Error:', error);
      setMessages(prev => [
        ...prev,
        { role: 'model', content: 'Inna lillahi wa inna ilayhi raji\'un. A network or API key error occurred while connecting to Gemini AI. Please verify your connection or try again in a moment.' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/40 px-4 py-1.5 rounded-full text-amber-300 text-xs font-bold">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
          <span>Advanced Gemini AI Islamic Scholar</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Gemini AI Islamic Assistant</h1>
        <p className="text-sm text-slate-300">
          Multi-turn intelligent assistant powered by Gemini for deep reasoning, Quranic insights, and authenticated Islamic scholarship.
        </p>
      </div>

      {/* Model Selector Bar */}
      <div className="bg-slate-900 border border-amber-500/30 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center space-x-2 text-xs font-bold text-amber-400">
          <Bot className="w-4 h-4" />
          <span>Select Gemini Model:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedModel('gemini-2.5-flash')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedModel === 'gemini-2.5-flash' ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-300 border border-emerald-900'
            }`}
          >
            Gemini 2.5 Flash (Recommended)
          </button>
          <button
            onClick={() => setSelectedModel('gemini-2.5-pro')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedModel === 'gemini-2.5-pro' ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-300 border border-emerald-900'
            }`}
          >
            Gemini 2.5 Pro (Deep Reasoning)
          </button>
        </div>
      </div>

      {/* Prompt Suggestions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {promptSuggestions.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            className="p-3.5 bg-slate-900/80 hover:bg-emerald-950/50 border border-emerald-900/70 rounded-2xl text-xs text-left text-slate-200 hover:text-amber-300 transition-all flex items-center justify-between group shadow-md"
          >
            <div className="flex items-center space-x-2.5">
              <MessageSquare className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{prompt}</span>
            </div>
            <Sparkles className="w-3.5 h-3.5 text-amber-400 opacity-0 group-hover:opacity-150 transition-opacity" />
          </button>
        ))}
      </div>

      {/* Scrollable Chat Thread Container */}
      <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col h-[55vh] space-y-6">
        
        {/* Messages Thread */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                msg.role === 'user' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-emerald-600 text-white font-bold'
              }`}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>

              <div className={`max-w-[80%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xl ${
                msg.role === 'user'
                  ? 'bg-amber-500/15 border border-amber-500/30 text-white rounded-tr-none'
                  : 'bg-slate-950 border border-emerald-900 text-slate-100 rounded-tl-none font-light'
              }`}>
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 animate-pulse" />
              </div>
              <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-900 text-slate-400 text-xs flex items-center space-x-2">
                <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                <span>Gemini AI is formulating an authentic scholarly response...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="pt-4 border-t border-emerald-950 flex items-center space-x-3">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask anything about Quran, Hadith, Duas, or Islamic guidance..."
            className="flex-1 px-4 py-3.5 bg-slate-950 border border-emerald-500/50 rounded-2xl text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 shadow-inner"
          />

          <button
            type="submit"
            disabled={isLoading || !inputMessage.trim()}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-amber-500/30 flex items-center space-x-2 disabled:opacity-50 transition-all"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
};
