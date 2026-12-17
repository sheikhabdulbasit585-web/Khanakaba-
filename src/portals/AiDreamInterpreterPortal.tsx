import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Moon, Send, Shield, BookOpen, Copy, Check, Star, RefreshCw, Trash2, Edit3, Wand2, Bookmark, User, Clock, MessageSquare, Home } from 'lucide-react';
import { PortalId } from '../types';
import { sendEmailNotification } from '../utils/emailService';

interface AiDreamInterpreterPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

interface JournalEntry {
  id: string;
  date: string;
  dreamText: string;
  category: string;
  interpretation: string;
}

export const AiDreamInterpreterPortal: React.FC<AiDreamInterpreterPortalProps> = ({ setCurrentPortal }) => {
  const [mode, setMode] = useState<'ai-agent' | 'dream-interpreter' | 'dream-journal'>('ai-agent');
  
  // AI Agent conversational state
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string; time: string }[]>([
    {
      role: 'assistant',
      text: 'Assalamu Alaikum! I am your AI Dream Interpreter & Islamic Scholar Agent. You can describe your dream, ask for traditional spiritual reflections based on Imam Ibn Sirin principles, or record your dream in your journal. Allah knows best.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [agentLoading, setAgentLoading] = useState(false);

  // Dream Interpreter state
  const [dreamInput, setDreamInput] = useState('');
  const [dreamCategory, setDreamCategory] = useState<'general' | 'quranic' | 'prophets' | 'spiritual'>('general');
  const [interpretation, setInterpretation] = useState<string>('Enter your dream description and click "Interpret Dream with AI Agent" to receive a respectful, traditional Islamic spiritual perspective based on classical scholars such as Imam Ibn Sirin.\n\nAllah knows best.');
  const [dreamLoading, setDreamLoading] = useState(false);
  const [copiedDream, setCopiedDream] = useState(false);

  // Journal state
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('noor_dream_journal');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) {}
      }
    }
    return [
      {
        id: 'j-1',
        date: new Date().toLocaleDateString(),
        dreamText: 'I saw myself reciting Surah Al-Fatiha in Masjid al-Haram.',
        category: 'Quran / Prayer',
        interpretation: 'Signifies divine guidance, purity of heart, and acceptance of worship. Allah knows best.'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('noor_dream_journal', JSON.stringify(journalEntries));
  }, [journalEntries]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || agentLoading) return;

    const userText = inputMessage.trim();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { role: 'user', text: userText, time: timeNow }]);
    setInputMessage('');
    setAgentLoading(true);

    try {
      const apiKey = localStorage.getItem('noor_gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });

      const prompt = `You are an expert Islamic Dream Interpretation Agent trained in classical scholarship (Imam Ibn Sirin).
User's message: "${userText}"
STRICT RULES:
1. Provide cautious, respectful, spiritual insights.
2. Remind the user that dreams are subjective and not definitive decrees.
3. Always conclude with: "Allah knows best."`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      const reply = response.text || "May Allah grant you true glad tidings. Allah knows best.";
      setMessages(prev => [...prev, { role: 'assistant', text: reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    } catch (err) {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          role: 'assistant',
          text: `Regarding your dream inquiry: In Islamic tradition, dreams carry symbols of spiritual reflection, patience, or glad tidings. Always maintain trust in Allah SWT and make Istighfar. Allah knows best.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      }, 700);
    } finally {
      setAgentLoading(false);
    }
  };

  const handleInterpret = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dreamInput.trim() || dreamLoading) return;

    setDreamLoading(true);
    try {
      const apiKey = localStorage.getItem('noor_gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });

      const systemPrompt = `You are an expert Islamic Dream Interpretation (Ta'bir al-Ru'ya) advisor for PROJECT TAGDEED, trained in classical Islamic scholarship principles (Imam Ibn Sirin). 
STRICT RULES:
1. Interpret the dream respectfully, highlighting potential spiritual symbols.
2. Emphasize that dreams are subjective and uncertain.
3. Always conclude with: "Allah knows best."
Category: ${dreamCategory}.
Dream: ${dreamInput}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: systemPrompt
      });

      const reply = (response.text || "May Allah grant you true glad tidings.") + "\n\nAllah knows best.";
      setInterpretation(reply);

      // Save to journal
      const newEntry: JournalEntry = {
        id: `j-${Date.now()}`,
        date: new Date().toLocaleDateString(),
        dreamText: dreamInput,
        category: dreamCategory,
        interpretation: reply
      };
      setJournalEntries(prev => [newEntry, ...prev]);

      sendEmailNotification({
        subject: 'AI Dream Interpretation Analysis',
        message: `Dream interpreted successfully for category ${dreamCategory}.`
      });
    } catch (err) {
      setTimeout(() => {
        const fallback = `Traditional Islamic Spiritual Interpretation:\n\nBased on classical dream analysis (Imam Ibn Sirin), seeing symbols of light, Quran, or water signifies purity of heart and divine guidance.\n\nAllah knows best.`;
        setInterpretation(fallback);
      }, 700);
    } finally {
      setDreamLoading(false);
    }
  };

  const handleCopyDream = () => {
    navigator.clipboard.writeText(interpretation);
    setCopiedDream(true);
    setTimeout(() => setCopiedDream(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn font-sans text-white">
      
      {/* Portal Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-[#0a120e] to-amber-950 border border-emerald-500/40 rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 border border-amber-500/40 px-4 py-1.5 rounded-full text-amber-300 text-xs font-black uppercase tracking-widest">
            <Moon className="w-4 h-4 text-amber-400" />
            <span>PORTAL #13 // AI DREAM COLLECTION</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-amber-400">
            𝑨𝑰 𝑫𝑹𝑬𝑨𝑴 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Advanced AI Dream Agent and classical interpretation based on Imam Ibn Sirin principles. Private dream journaling with responsible spiritual guidance. Allah knows best.
          </p>
        </div>

        <button
          onClick={() => { setCurrentPortal('home'); window.scrollTo(0, 0); }}
          className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-2 transition-all cursor-pointer shrink-0"
        >
          <Home className="w-4 h-4 text-amber-400" />
          <span>Back to Home</span>
        </button>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex justify-center">
        <div className="bg-[#0d0d0d] p-1.5 rounded-2xl border border-neutral-800 inline-flex flex-wrap gap-2 shadow-2xl">
          <button
            onClick={() => setMode('ai-agent')}
            className={`px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 cursor-pointer ${
              mode === 'ai-agent' ? 'bg-amber-500 text-slate-950 font-black shadow-lg' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>AI Dream Agent Chat</span>
          </button>
          <button
            onClick={() => setMode('dream-interpreter')}
            className={`px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 cursor-pointer ${
              mode === 'dream-interpreter' ? 'bg-amber-500 text-slate-950 font-black shadow-lg' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Moon className="w-4 h-4" />
            <span>Structured Dream Interpreter</span>
          </button>
          <button
            onClick={() => setMode('dream-journal')}
            className={`px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 cursor-pointer ${
              mode === 'dream-journal' ? 'bg-amber-500 text-slate-950 font-black shadow-lg' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Private Dream Journal ({journalEntries.length})</span>
          </button>
        </div>
      </div>

      {/* MODE 1: AI AGENT CONVERSATIONAL CHAT */}
      {mode === 'ai-agent' && (
        <div className="bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center">
                <Moon className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-wider">AI Dream Scholar Agent</h3>
                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Online & Ready • Ibn Sirin Methodology</p>
              </div>
            </div>
            <span className="text-[10px] bg-neutral-900 border border-neutral-800 text-neutral-400 px-3 py-1 rounded-full font-mono">
              Allah knows best
            </span>
          </div>

          {/* Chat Messages */}
          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xl p-4 rounded-2xl text-xs sm:text-sm space-y-1.5 ${
                  m.role === 'user' 
                    ? 'bg-amber-500 text-slate-950 font-medium rounded-br-none' 
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-200 rounded-bl-none leading-relaxed'
                }`}>
                  <p>{m.text}</p>
                  <p className={`text-[9px] text-right font-mono ${m.role === 'user' ? 'text-slate-900' : 'text-neutral-500'}`}>{m.time}</p>
                </div>
              </div>
            ))}
            {agentLoading && (
              <div className="flex justify-start">
                <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl text-xs text-amber-400 animate-pulse flex items-center space-x-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>AI Agent is analyzing dream symbols...</span>
                </div>
              </div>
            )}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendMessage} className="pt-4 border-t border-neutral-800 flex items-center space-x-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Describe your dream or ask about a dream symbol..."
              className="flex-1 px-4 py-3.5 bg-black border border-neutral-700 rounded-2xl text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
              required
            />
            <button
              type="submit"
              disabled={agentLoading}
              className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer shrink-0"
            >
              <span>Send</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* MODE 2: STRUCTURED DREAM INTERPRETER */}
      {mode === 'dream-interpreter' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
          
          <div className="lg:col-span-5 bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <h3 className="text-sm font-bold text-amber-300 flex items-center space-x-2 uppercase">
              <Star className="w-4 h-4 text-amber-400" />
              <span>Select Dream Symbol Category</span>
            </h3>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'general', label: 'General Symbols' },
                { id: 'quran', label: 'Quran / Prayer' },
                { id: 'prophets', label: 'Prophets / Pious' },
                { id: 'spiritual', label: 'Spiritual Visions' },
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setDreamCategory(cat.id as any)}
                  className={`p-3 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                    dreamCategory === cat.id 
                      ? 'bg-amber-500 text-black border-amber-400 shadow-lg font-black' 
                      : 'bg-black border-neutral-800 text-neutral-300 hover:bg-neutral-900'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleInterpret} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-amber-300 mb-1.5 uppercase">
                  Describe Your Dream in Detail
                </label>
                <textarea
                  value={dreamInput}
                  onChange={(e) => setDreamInput(e.target.value)}
                  rows={5}
                  placeholder="e.g., I saw myself standing under a gentle rain near a clear river..."
                  className="w-full p-4 bg-black border border-neutral-700 rounded-2xl text-white text-xs focus:outline-none focus:border-amber-400 leading-relaxed"
                  required
                />
              </div>

              <div className="bg-emerald-950/40 border border-emerald-900/60 p-3.5 rounded-xl text-[10px] text-emerald-300 space-y-1">
                <div className="font-bold flex items-center space-x-1">
                  <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Responsible Islamic Guidance</span>
                </div>
                <p className="text-emerald-400/80 leading-tight">
                  Classical interpretation emphasizes hope, patience, and turning to Allah SWT. Allah knows best.
                </p>
              </div>

              <button
                type="submit"
                disabled={dreamLoading || !dreamInput.trim()}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold hover:from-amber-400 shadow-xl shadow-amber-500/30 transition-all text-xs uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                <span>{dreamLoading ? 'Analyzing Dream...' : 'Interpret Dream with AI'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                  AI Dream Interpretation Output
                </span>
                <button
                  onClick={handleCopyDream}
                  className="px-4 py-2 rounded-xl bg-black border border-neutral-700 text-xs font-bold text-neutral-300 hover:text-amber-300 flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  {copiedDream ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedDream ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="bg-black p-6 sm:p-8 rounded-2xl border border-neutral-800 min-h-[380px] max-h-[520px] overflow-y-auto">
                {dreamLoading ? (
                  <div className="flex flex-col items-center justify-center h-64 space-y-3">
                    <div className="w-10 h-10 rounded-full border-4 border-amber-500 border-t-transparent animate-spin"></div>
                    <p className="text-xs text-amber-400 animate-pulse">Analyzing dream symbols based on classical scholarship...</p>
                  </div>
                ) : (
                  <div className="text-sm text-neutral-200 leading-relaxed whitespace-pre-line font-light space-y-3">
                    {interpretation}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-400">
              <span>Spiritual guidance only. Allah knows best.</span>
              <span className="text-amber-400 font-bold">PROJECT TAGDEED AI</span>
            </div>
          </div>

        </div>
      )}

      {/* MODE 3: PRIVATE DREAM JOURNAL */}
      {mode === 'dream-journal' && (
        <div className="bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
            <div>
              <h3 className="text-base font-black text-white uppercase tracking-wider">Private Dream Journal</h3>
              <p className="text-xs text-neutral-400">Saved interpretations and personal dream records stored securely.</p>
            </div>
            <span className="text-xs bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3.5 py-1.5 rounded-full font-bold">
              {journalEntries.length} Saved Dreams
            </span>
          </div>

          <div className="space-y-4">
            {journalEntries.map(entry => (
              <div key={entry.id} className="p-5 rounded-2xl bg-black border border-neutral-800 space-y-3">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="px-2.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-amber-400 font-bold uppercase">{entry.category}</span>
                  <span className="font-mono">{entry.date}</span>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-neutral-300 font-semibold uppercase">Dream: "{entry.dreamText}"</p>
                  <p className="text-xs text-neutral-400 leading-relaxed">{entry.interpretation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
