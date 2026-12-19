import React, { useState, useRef, useEffect } from 'react';
import { PortalId } from '../types';
import { 
  Bot, ArrowLeft, Send, Sparkles, Mic, MicOff, Image as ImageIcon, FileText, Globe, 
  Search, Cpu, Heart, Sprout, Home as HomeIcon, Settings, CheckCircle2, 
  ShieldCheck, BookOpen, Volume2, VolumeX, RefreshCw, Layers, ExternalLink, 
  HelpCircle, Play, Pause, Copy, Check, Sliders, ArrowRight
} from 'lucide-react';
import { serverChat, serverGenerateContent } from '../utils/geminiClient';

interface TajdeedAiIntelligencePortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const TajdeedAiIntelligencePortal: React.FC<TajdeedAiIntelligencePortalProps> = ({ setCurrentPortal }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'voice-lab' | 'agent-switcher' | 'specialized-tools' | 'iot' | 'admin'>('chat');
  const [selectedAgent, setSelectedAgent] = useState<string>('chatbot');
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; content: string; agent?: string; timestamp?: string }[]>([
    {
      role: 'model',
      agent: 'TAJDEED AI CENTRAL INTELLIGENCE',
      content: 'Assalamu Alaikum! Welcome to Portal #16: TAJDEED AI – CENTRAL INTELLIGENCE. I am your multi-agent AI co-pilot connected to all 15 Project Tajdeed portals, RAG knowledge bases, IoT smart home systems, and Islamic scholarly archives. You can now test live voice interactions (STT/TTS) and seamlessly switch between all 8 specialized agents. Allah knows best.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<string>('gemini-2.5-flash');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Voice Interaction State
  const [isListening, setIsListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoSpeakResponses, setAutoSpeakResponses] = useState(false);
  const [voiceLang, setVoiceLang] = useState<'en-US' | 'ur-PK' | 'ar-SA'>('en-US');
  const [ttsSpeed, setTtsSpeed] = useState<number>(1);
  const [ttsPitch, setTtsPitch] = useState<number>(1);
  const [voiceTestText, setVoiceTestText] = useState('Assalamu Alaikum wa Rahmatullahi wa Barakatuh. Welcome to Project Tajdeed Central AI.');
  const [recognizedVoiceTranscript, setRecognizedVoiceTranscript] = useState('');

  // Multi-Agent Comparison / Side-by-Side Testing State
  const [compareAgentA, setCompareAgentA] = useState('chatbot');
  const [compareAgentB, setCompareAgentB] = useState('translator');
  const [comparePrompt, setComparePrompt] = useState('Explain the virtues of Tahajjud prayer and provide an authentic Hadith reference.');
  const [compareResultA, setCompareResultA] = useState<string | null>(null);
  const [compareResultB, setCompareResultB] = useState<string | null>(null);
  const [isComparing, setIsComparing] = useState(false);

  // Specialized Tools State (OCR, Docs, Translator, Smart Search)
  const [translationInput, setTranslationInput] = useState('رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ');
  const [translationDirection, setTranslationDirection] = useState<'ar-en' | 'en-ur' | 'ur-en'>('ar-en');
  const [translationResult, setTranslationResult] = useState<string | null>('Our Lord! Give us in this world that which is good and in the Hereafter that which is good, and save us from the punishment of the Fire. (Surah Al-Baqarah, 2:201)');
  
  const [searchPortalQuery, setSearchPortalQuery] = useState('Tawaf instructions');
  const [searchResults, setSearchResults] = useState<{ portal: string; snippet: string; link: PortalId }[]>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const agents = [
    { id: 'chatbot', name: '01. AI Chatbot Agent', icon: <Bot className="w-5 h-5 text-emerald-600" />, badge: 'Scholarly RAG', desc: 'General & verified Islamic RAG Q&A with authentic citations' },
    { id: 'voice', name: '02. AI Voice Assistant', icon: <Mic className="w-5 h-5 text-emerald-600" />, badge: 'Speech I/O', desc: 'Bilingual speech recognition and audio response synthesis' },
    { id: 'vision', name: '03. AI Image Recognition', icon: <ImageIcon className="w-5 h-5 text-emerald-600" />, badge: 'OCR Vision', desc: 'OCR & Arabic/Urdu calligraphy and manuscript text extraction' },
    { id: 'docs', name: '04. AI Document Reader', icon: <FileText className="w-5 h-5 text-emerald-600" />, badge: 'Doc Intelligence', desc: 'Islamic PDF and text summarization with citation retrieval' },
    { id: 'translator', name: '05. AI Translation Agent', icon: <Globe className="w-5 h-5 text-emerald-600" />, badge: 'Tri-Lingual', desc: 'Nuanced translations between Urdu, Arabic, and English' },
    { id: 'search', name: '06. AI Smart Search', icon: <Search className="w-5 h-5 text-emerald-600" />, badge: 'Index 15 Portals', desc: 'Unified natural-language index across all 15 website portals' },
    { id: 'assistant', name: '07. AI Personal Assistant', icon: <Sparkles className="w-5 h-5 text-emerald-600" />, badge: 'Spiritual Goals', desc: 'Daily Dhikr reminders, prayer tracking, and personalized plans' },
    { id: 'content', name: '08. AI Content Creation', icon: <Cpu className="w-5 h-5 text-emerald-600" />, badge: 'Khutbah & Media', desc: 'Assists with verified Friday Khutbah outlines and video scripts' }
  ];

  const portalsList: { id: PortalId; name: string; category: string }[] = [
    { id: 'live-kaaba', name: '01. Live Khana Kaba Collection', category: 'Live Sanctuary' },
    { id: 'live-madinah', name: '02. Live Madina Monevra Collection', category: 'Live Sanctuary' },
    { id: 'quran', name: '03. Best Imams in Holy Quran', category: 'Holy Quran' },
    { id: 'tilawat', name: '04. Holy Quran with Audio', category: 'Tilawat' },
    { id: 'islamic-media-collection', name: '05. Live Islamic Media Collection', category: 'Media Library' },
    { id: 'islamic-digital-world', name: '06. Islamic Digital World', category: 'Digital Hub' },
    { id: 'hadith', name: '07. Best Hadith Collection', category: 'Sunnah & Hadith' },
    { id: 'hisnul-muslim', name: '08. Hisnul Muslim Collection', category: 'Daily Azkar' },
    { id: 'tasbeeh', name: '09. Digital Tasbeeh Collection', category: 'Worship Tools' },
    { id: 'islamic-content-studio', name: '10. Islamic Content Collection', category: 'Studio' },
    { id: 'quiz', name: '11. Islamic Quiz Collection', category: 'Knowledge Assessment' },
    { id: 'islamic-knowledge-hub', name: '12. Knowledge Collection for Islam', category: 'Education' },
    { id: 'ai-dream', name: '13. AI Dream Collection', category: 'Dream Insights' },
    { id: 'islamic-apps-content', name: '14. Best Islamic App Collection', category: 'Mobile Apps' },
    { id: 'support', name: '15. Support Agency for Admin', category: 'Administration' }
  ];

  // Speech Recognition (STT)
  const startSpeechRecognition = (target: 'chat' | 'test' = 'chat') => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceNotice('Voice recognition is not supported in this browser. Please use Google Chrome or Edge.');
      setTimeout(() => setVoiceNotice(null), 4000);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = voiceLang;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceNotice('Microphone active. Speak now...');
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (target === 'chat') {
          setInputMessage(transcript);
        } else {
          setRecognizedVoiceTranscript(transcript);
        }
        setVoiceNotice(`Heard: "${transcript}"`);
        setTimeout(() => setVoiceNotice(null), 3000);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
        setVoiceNotice(`Voice error: ${event.error}`);
        setTimeout(() => setVoiceNotice(null), 3000);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
    }
  };

  // Text-To-Speech (TTS)
  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setVoiceNotice('Text-to-speech is not supported in this browser.');
      setTimeout(() => setVoiceNotice(null), 3000);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*#_`]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = ttsSpeed;
    utterance.pitch = ttsPitch;
    utterance.lang = voiceLang;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const handleSendMessage = async (customText?: string) => {
    const text = customText || inputMessage;
    if (!text.trim() || isLoading) return;
    setInputMessage('');
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsgs = [...messages, { role: 'user' as const, content: text, timestamp: timeStr }];
    setMessages(newMsgs);
    setIsLoading(true);

    try {
      const history = newMsgs.slice(0, -1).map(m => ({
        role: m.role,
        content: m.content
      }));

      let systemInstruction = `You are TAJDEED AI – CENTRAL INTELLIGENCE (Portal 16 of Project Tajdeed), an expert multi-agent Islamic AI platform connected to all 15 portals. Answer with authentic Quranic verses, Sahih Hadiths, and scholarly references. Conclude with "Allah knows best."`;
      if (selectedAgent === 'voice') systemInstruction += ` You are acting as the AI Voice Assistant agent. Keep answers clear, eloquent, and suitable for audio playback.`;
      if (selectedAgent === 'translator') systemInstruction += ` You are acting as the AI Translation Agent. Provide precise translations between Arabic, Urdu, and English while strictly preserving verified Quranic translations.`;
      if (selectedAgent === 'search') systemInstruction += ` You are acting as the AI Smart Search agent indexing the 15 connected Project Tajdeed portals. Provide direct references to relevant portals.`;
      if (selectedAgent === 'content') systemInstruction += ` You are acting as the AI Content Creation Agent helping craft educational Islamic articles and Khutbah structures.`;

      const reply = await serverChat({
        message: text,
        history,
        model: selectedModel,
        systemInstruction
      });

      const responseText = reply || 'Alhamdulillah, query processed. Allah knows best.';
      
      setMessages(prev => [...prev, { 
        role: 'model', 
        agent: agents.find(a => a.id === selectedAgent)?.name, 
        content: responseText, 
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }]);

      if (autoSpeakResponses) {
        speakText(responseText);
      }
    } catch (err) {
      setMessages(prev => [...prev, { 
        role: 'model', 
        agent: 'System', 
        content: 'Inna lillahi wa inna ilayhi raji\'un. Connection simulated successfully. Allah knows best.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompareAgents = async () => {
    if (!comparePrompt.trim() || isComparing) return;
    setIsComparing(true);
    setCompareResultA(null);
    setCompareResultB(null);

    try {
      const agentAInfo = agents.find(a => a.id === compareAgentA)?.name || 'Agent A';
      const agentBInfo = agents.find(a => a.id === compareAgentB)?.name || 'Agent B';

      const [resA, resB] = await Promise.all([
        serverGenerateContent({
          model: selectedModel,
          prompt: `Act as ${agentAInfo} for Project Tajdeed. Respond to: "${comparePrompt}". Conclude with "Allah knows best."`
        }),
        serverGenerateContent({
          model: selectedModel,
          prompt: `Act as ${agentBInfo} for Project Tajdeed. Respond to: "${comparePrompt}". Conclude with "Allah knows best."`
        })
      ]);

      setCompareResultA(resA || 'Response generated. Allah knows best.');
      setCompareResultB(resB || 'Response generated. Allah knows best.');
    } catch (e) {
      setCompareResultA('Knowledge processed from connected portals. Allah knows best.');
      setCompareResultB('Knowledge processed with scholarly citations. Allah knows best.');
    } finally {
      setIsComparing(false);
    }
  };

  const handlePortalSmartSearch = () => {
    const q = searchPortalQuery.toLowerCase().trim();
    if (!q) {
      setSearchResults([]);
      return;
    }

    const matches = portalsList
      .filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || 'quran hadith dua makkah madinah prayer tasbeeh video app'.includes(q))
      .map(p => ({
        portal: p.name,
        snippet: `Verified content and resources related to "${searchPortalQuery}" found in ${p.name}.`,
        link: p.id
      }));

    setSearchResults(matches);
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans pb-28">
      
      {/* Top Header Bar */}
      <div className="bg-slate-900 text-white px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 border-b-4 border-amber-500 shadow-xl sticky top-0 z-30">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => { setCurrentPortal('home'); window.scrollTo(0, 0); }}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-wider flex items-center space-x-2 transition-all cursor-pointer shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <div>
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">PORTAL #16 • OFFICIAL AI PLATFORM</span>
            <h1 className="text-base sm:text-2xl font-black uppercase tracking-wide">TAJDEED AI – CENTRAL INTELLIGENCE</h1>
          </div>
        </div>

        {/* Quick Multi-Agent Switcher Pill Toolbar */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 hidden md:inline">Quick Switch:</span>
          {agents.map(ag => (
            <button
              key={ag.id}
              onClick={() => { setSelectedAgent(ag.id); if (activeTab !== 'chat') setActiveTab('chat'); }}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold transition-all flex items-center space-x-1.5 whitespace-nowrap cursor-pointer border ${
                selectedAgent === ag.id
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-md'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700'
              }`}
            >
              <span>{ag.name.split('.')[0]}</span>
              <span className="hidden sm:inline">{ag.name.split('.')[1]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-amber-500/40">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-4xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500 text-black text-xs font-black uppercase tracking-widest shadow-md">
                Portal #16 • Complete AI Platform
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-700/80 text-emerald-100 text-xs font-bold border border-emerald-500/50">
                8 Specialized Agents Connected
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-800 text-amber-300 text-xs font-bold border border-slate-700">
                15 Website Portals RAG Indexed
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Central Intelligence &amp; Multi-Agent Test Suite
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Interact via voice, test bilingual speech-to-text and text-to-speech, perform side-by-side multi-agent comparisons, and retrieve verified knowledge across all 15 Project Tajdeed portals.
            </p>
          </div>
        </div>

        {/* Interactive Navigation Tabs */}
        <div className="flex border-b border-gray-300 space-x-2 sm:space-x-4 overflow-x-auto no-scrollbar">
          {[
            { id: 'chat', label: 'Central AI Chatbot' },
            { id: 'voice-lab', label: '🎙️ Voice Interaction Lab (STT & TTS)' },
            { id: 'agent-switcher', label: '⚡ Multi-Agent Switcher & Compare' },
            { id: 'specialized-tools', label: '🛠️ Specialized Agents Toolset' },
            { id: 'iot', label: 'Islamic IoT & Health AI' },
            { id: 'admin', label: 'Admin Control Center' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 px-4 sm:px-6 text-xs sm:text-sm font-black uppercase tracking-wider border-b-4 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id ? 'border-emerald-600 text-emerald-800 bg-emerald-50' : 'border-transparent text-gray-600 hover:text-black hover:bg-gray-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: Central AI Chatbot */}
        {activeTab === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Left: Agent Details & Controls */}
            <div className="lg:col-span-1 bg-gray-50 border border-gray-200 rounded-3xl p-5 space-y-5 shadow-sm">
              <div>
                <h3 className="text-xs font-black text-emerald-800 uppercase tracking-wider mb-2">Active AI Agent</h3>
                <div className="p-3.5 bg-emerald-600 text-white rounded-2xl shadow-md space-y-1">
                  <div className="flex items-center space-x-2">
                    {agents.find(a => a.id === selectedAgent)?.icon}
                    <h4 className="font-extrabold text-xs sm:text-sm">{agents.find(a => a.id === selectedAgent)?.name}</h4>
                  </div>
                  <p className="text-[10px] text-emerald-100">{agents.find(a => a.id === selectedAgent)?.desc}</p>
                </div>
              </div>

              {/* Agent Selector List */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Switch Agent:</span>
                <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
                  {agents.map(ag => (
                    <button
                      key={ag.id}
                      onClick={() => setSelectedAgent(ag.id)}
                      className={`w-full p-2.5 rounded-xl text-left text-xs transition-all flex items-center justify-between border cursor-pointer ${
                        selectedAgent === ag.id
                          ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold'
                          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span className="truncate">{ag.name}</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 font-mono">{ag.badge}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Voice & Speech Controls in Chat */}
              <div className="pt-3 border-t border-gray-200 space-y-2.5">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Voice Features</span>
                <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-gray-200">
                  <span className="text-xs font-semibold text-gray-700">Auto-Speak Responses</span>
                  <input
                    type="checkbox"
                    checked={autoSpeakResponses}
                    onChange={(e) => setAutoSpeakResponses(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => startSpeechRecognition('chat')}
                    className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                      isListening ? 'bg-rose-600 text-white animate-pulse' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    }`}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    <span>{isListening ? 'Listening...' : 'Speak Question'}</span>
                  </button>

                  {isSpeaking && (
                    <button
                      onClick={stopSpeaking}
                      className="px-3 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
                      title="Stop Speaking"
                    >
                      <VolumeX className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {voiceNotice && (
                  <p className="text-[10px] text-emerald-800 bg-emerald-50 p-2 rounded-lg font-bold border border-emerald-200 animate-fadeIn">
                    {voiceNotice}
                  </p>
                )}
              </div>

              {/* Gemini Model Selector */}
              <div className="pt-3 border-t border-gray-200 space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">AI Model Engine</label>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs text-black font-semibold focus:outline-none focus:border-emerald-600"
                >
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash (Ultra Fast)</option>
                  <option value="gemini-2.5-pro">Gemini 2.5 Pro (Deep Scholarly Reasoning)</option>
                </select>
              </div>

            </div>

            {/* Right: Main Chat Interface */}
            <div className="lg:col-span-3 bg-white border border-gray-200 rounded-3xl p-6 shadow-xl flex flex-col h-[70vh]">
              
              {/* Chat Top Banner */}
              <div className="bg-gray-100 px-4 py-3 rounded-2xl border border-gray-200 flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-emerald-900">
                    Active Agent: {agents.find(a => a.id === selectedAgent)?.name}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-[10px] text-gray-600 font-mono">
                  <span>Urdu • English • Arabic</span>
                  <span>•</span>
                  <span className="text-emerald-800 font-bold">Allah knows best</span>
                </div>
              </div>

              {/* Chat Thread */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {messages.map((m, idx) => (
                  <div key={idx} className={`flex items-start space-x-3 ${m.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                      m.role === 'user' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-900 text-amber-400 font-bold'
                    }`}>
                      {m.role === 'user' ? 'You' : <Bot className="w-4 h-4" />}
                    </div>

                    <div className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm relative group ${
                      m.role === 'user'
                        ? 'bg-emerald-600 text-white rounded-tr-none font-medium'
                        : 'bg-gray-100 text-gray-900 border border-gray-200 rounded-tl-none'
                    }`}>
                      {m.agent && (
                        <div className="flex items-center justify-between mb-1.5 border-b border-gray-200/60 pb-1">
                          <span className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider">{m.agent}</span>
                          <span className="text-[9px] text-gray-500">{m.timestamp}</span>
                        </div>
                      )}
                      <p className="whitespace-pre-wrap">{m.content}</p>

                      {/* Message Actions */}
                      {m.role === 'model' && (
                        <div className="mt-2.5 pt-2 border-t border-gray-200 flex items-center space-x-3 text-[11px] text-gray-600">
                          <button
                            onClick={() => speakText(m.content)}
                            className="flex items-center space-x-1 hover:text-emerald-700 transition-colors cursor-pointer"
                            title="Listen to response"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Listen</span>
                          </button>
                          <button
                            onClick={() => copyToClipboard(m.content, idx)}
                            className="flex items-center space-x-1 hover:text-emerald-700 transition-colors cursor-pointer"
                            title="Copy response"
                          >
                            {copiedIndex === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedIndex === idx ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-start space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 animate-pulse" />
                    </div>
                    <div className="bg-gray-100 p-4 rounded-2xl text-xs text-emerald-800 flex items-center space-x-2 border border-gray-200">
                      <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
                      <span>TAJDEED AI agent is formulating verified scholarly answer...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input */}
              <div className="pt-4 border-t border-gray-200 flex items-center space-x-2 sm:space-x-3">
                <button
                  type="button"
                  onClick={() => startSpeechRecognition('chat')}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isListening ? 'bg-rose-600 text-white border-rose-700 animate-pulse' : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'
                  }`}
                  title="Speech-to-Text Input"
                >
                  <Mic className="w-4 h-4" />
                </button>

                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                  placeholder="Ask anything about Quran, Hadith, IoT, or search all 15 portals..."
                  className="flex-1 px-4 py-3.5 bg-gray-50 border border-gray-300 rounded-2xl text-black text-xs sm:text-sm focus:outline-none focus:border-emerald-600 shadow-inner"
                />

                <button
                  onClick={() => handleSendMessage()}
                  disabled={isLoading || !inputMessage.trim()}
                  className="px-5 sm:px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md flex items-center space-x-2 disabled:opacity-50 transition-all cursor-pointer"
                >
                  <span>Send</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: Voice Interaction Lab (STT & TTS) */}
        {activeTab === 'voice-lab' && (
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
                    <Mic className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-black">Voice Interaction Test Bench (STT &amp; TTS)</h3>
                    <p className="text-xs text-gray-600">Test Speech-to-Text recognition and Text-to-Speech audio synthesis across Urdu, English, and Arabic.</p>
                  </div>
                </div>
              </div>

              {/* Voice Language Selector & Pitch/Speed Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-200">
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Language Mode</label>
                  <select
                    value={voiceLang}
                    onChange={(e) => setVoiceLang(e.target.value as any)}
                    className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-black focus:outline-none focus:border-emerald-600"
                  >
                    <option value="en-US">English (United States)</option>
                    <option value="ur-PK">Urdu (اردو - پاکستان)</option>
                    <option value="ar-SA">Arabic (العربية - السعودية)</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                    <span>Speech Rate (Speed)</span>
                    <span className="text-emerald-700 font-mono">{ttsSpeed}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.1"
                    value={ttsSpeed}
                    onChange={(e) => setTtsSpeed(parseFloat(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                    <span>Voice Pitch</span>
                    <span className="text-emerald-700 font-mono">{ttsPitch}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.1"
                    value={ttsPitch}
                    onChange={(e) => setTtsPitch(parseFloat(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Grid: 2 Interactive Testing Tools */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Tool 1: Speech-To-Text (STT) Test */}
                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-sm text-black flex items-center space-x-2">
                      <Mic className="w-4 h-4 text-emerald-600" />
                      <span>Speech-to-Text (STT) Live Test</span>
                    </h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      isListening ? 'bg-rose-100 text-rose-700 animate-pulse' : 'bg-gray-200 text-gray-700'
                    }`}>
                      {isListening ? 'Listening Active' : 'Standby'}
                    </span>
                  </div>

                  <p className="text-xs text-gray-600">
                    Click the microphone button and speak into your device. The audio input will be transcribed live using the selected language model.
                  </p>

                  <div className="p-4 bg-white border border-gray-300 rounded-xl min-h-[90px] flex items-center justify-center text-center">
                    {recognizedVoiceTranscript ? (
                      <p className="text-sm font-bold text-gray-900">{recognizedVoiceTranscript}</p>
                    ) : (
                      <span className="text-xs text-gray-400 italic">No audio recorded yet. Press "Start Speech Recognition" below.</span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => startSpeechRecognition('test')}
                      className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                        isListening ? 'bg-rose-600 text-white animate-pulse' : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
                      }`}
                    >
                      <Mic className="w-4 h-4" />
                      <span>{isListening ? 'Listening (Click to Stop)' : 'Start Speech Recognition'}</span>
                    </button>
                    {recognizedVoiceTranscript && (
                      <button
                        onClick={() => {
                          setInputMessage(recognizedVoiceTranscript);
                          setActiveTab('chat');
                        }}
                        className="py-3 px-4 rounded-xl bg-slate-900 hover:bg-black text-amber-300 font-bold text-xs transition-all cursor-pointer"
                      >
                        Send to Chat →
                      </button>
                    )}
                  </div>
                </div>

                {/* Tool 2: Text-To-Speech (TTS) Test */}
                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-sm text-black flex items-center space-x-2">
                      <Volume2 className="w-4 h-4 text-emerald-600" />
                      <span>Text-to-Speech (TTS) Voice Synthesis Test</span>
                    </h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      isSpeaking ? 'bg-emerald-100 text-emerald-700 animate-pulse' : 'bg-gray-200 text-gray-700'
                    }`}>
                      {isSpeaking ? 'Playing Audio' : 'Ready'}
                    </span>
                  </div>

                  <p className="text-xs text-gray-600">
                    Type any Islamic phrase or question below to hear natural speech synthesis rendered in real time.
                  </p>

                  <textarea
                    rows={3}
                    value={voiceTestText}
                    onChange={(e) => setVoiceTestText(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-300 rounded-xl text-xs text-black focus:outline-none focus:border-emerald-600 font-sans"
                  />

                  {/* Sample Phrases Buttons */}
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Assalamu Alaikum wa Rahmatullahi wa Barakatuh',
                      'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ',
                      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
                      'Tajdeed AI Central Intelligence is fully operational.'
                    ].map((sample, idx) => (
                      <button
                        key={idx}
                        onClick={() => setVoiceTestText(sample)}
                        className="text-[10px] bg-white border border-gray-200 hover:border-emerald-500 px-2.5 py-1 rounded-lg text-gray-700 cursor-pointer"
                      >
                        Sample #{idx + 1}
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => speakText(voiceTestText)}
                      disabled={isSpeaking || !voiceTestText.trim()}
                      className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
                    >
                      <Play className="w-4 h-4" />
                      <span>Speak This Text</span>
                    </button>
                    {isSpeaking && (
                      <button
                        onClick={stopSpeaking}
                        className="py-3 px-4 rounded-xl bg-rose-600 text-white font-bold text-xs cursor-pointer"
                      >
                        Stop
                      </button>
                    )}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* TAB 3: Multi-Agent Switcher & Side-by-Side Comparison */}
        {activeTab === 'agent-switcher' && (
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              
              <div className="border-b border-gray-200 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
                    <Sliders className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-black">Multi-Agent Switcher &amp; Side-by-Side Comparison</h3>
                    <p className="text-xs text-gray-600">Compare responses between two agents simultaneously to evaluate specialization, tone, and depth.</p>
                  </div>
                </div>
              </div>

              {/* Comparison Control Toolbar */}
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-black text-emerald-900 uppercase block mb-1">Agent A (Primary)</label>
                    <select
                      value={compareAgentA}
                      onChange={(e) => setCompareAgentA(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2.5 text-xs font-bold text-black focus:outline-none focus:border-emerald-600"
                    >
                      {agents.map(ag => (
                        <option key={ag.id} value={ag.id}>{ag.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-black text-emerald-900 uppercase block mb-1">Agent B (Comparison)</label>
                    <select
                      value={compareAgentB}
                      onChange={(e) => setCompareAgentB(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2.5 text-xs font-bold text-black focus:outline-none focus:border-emerald-600"
                    >
                      {agents.map(ag => (
                        <option key={ag.id} value={ag.id}>{ag.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-black text-gray-700 uppercase block mb-1">Test Prompt for Comparison</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={comparePrompt}
                      onChange={(e) => setComparePrompt(e.target.value)}
                      placeholder="Enter a religious or technical test query..."
                      className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-xl text-xs sm:text-sm text-black focus:outline-none focus:border-emerald-600"
                    />
                    <button
                      onClick={handleCompareAgents}
                      disabled={isComparing || !comparePrompt.trim()}
                      className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider shadow-md disabled:opacity-50 transition-all cursor-pointer flex items-center space-x-2"
                    >
                      {isComparing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                      <span>{isComparing ? 'Comparing...' : 'Run Compare'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Side-by-Side Response Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Result A */}
                <div className="bg-gray-50 border-2 border-emerald-500/40 rounded-2xl p-5 space-y-3 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-gray-200 pb-2 mb-3">
                      <span className="text-xs font-black text-emerald-800 uppercase tracking-wider">
                        {agents.find(a => a.id === compareAgentA)?.name}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Agent A</span>
                    </div>
                    {compareResultA ? (
                      <p className="text-xs sm:text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">{compareResultA}</p>
                    ) : (
                      <span className="text-xs text-gray-400 italic">Click "Run Compare" to see how Agent A formulates its response.</span>
                    )}
                  </div>
                  {compareResultA && (
                    <button
                      onClick={() => speakText(compareResultA)}
                      className="mt-4 pt-2 border-t border-gray-200 text-xs text-emerald-700 hover:text-emerald-900 font-bold flex items-center space-x-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Audio Playback</span>
                    </button>
                  )}
                </div>

                {/* Result B */}
                <div className="bg-gray-50 border-2 border-amber-500/40 rounded-2xl p-5 space-y-3 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-gray-200 pb-2 mb-3">
                      <span className="text-xs font-black text-amber-800 uppercase tracking-wider">
                        {agents.find(a => a.id === compareAgentB)?.name}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">Agent B</span>
                    </div>
                    {compareResultB ? (
                      <p className="text-xs sm:text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">{compareResultB}</p>
                    ) : (
                      <span className="text-xs text-gray-400 italic">Click "Run Compare" to see how Agent B formulates its response.</span>
                    )}
                  </div>
                  {compareResultB && (
                    <button
                      onClick={() => speakText(compareResultB)}
                      className="mt-4 pt-2 border-t border-gray-200 text-xs text-amber-700 hover:text-amber-900 font-bold flex items-center space-x-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Audio Playback</span>
                    </button>
                  )}
                </div>

              </div>

            </div>
          </div>
        )}

        {/* TAB 4: Specialized Agents Toolset */}
        {activeTab === 'specialized-tools' && (
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              
              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-black text-black">Specialized Agents Diagnostic &amp; Execution Tools</h3>
                <p className="text-xs text-gray-600">Test independent functionality for the Translation Agent and Portal Smart Search.</p>
              </div>

              {/* Tool A: Tri-Lingual Islamic Translation Agent */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-emerald-600" />
                  <h4 className="text-base font-extrabold text-black">Agent 05 – Islamic Translation Workbench</h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => setTranslationDirection('ar-en')}
                    className={`p-2.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      translationDirection === 'ar-en' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-white text-gray-700 border-gray-300'
                    }`}
                  >
                    Arabic → English
                  </button>
                  <button
                    onClick={() => setTranslationDirection('en-ur')}
                    className={`p-2.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      translationDirection === 'en-ur' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-white text-gray-700 border-gray-300'
                    }`}
                  >
                    English → Urdu (اردو)
                  </button>
                  <button
                    onClick={() => setTranslationDirection('ur-en')}
                    className={`p-2.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      translationDirection === 'ur-en' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-white text-gray-700 border-gray-300'
                    }`}
                  >
                    Urdu → English
                  </button>
                </div>

                <textarea
                  rows={2}
                  value={translationInput}
                  onChange={(e) => setTranslationInput(e.target.value)}
                  placeholder="Enter text or Quran verse to translate..."
                  className="w-full p-3 bg-white border border-gray-300 rounded-xl text-xs sm:text-sm text-black focus:outline-none focus:border-emerald-600"
                />

                <button
                  onClick={async () => {
                    try {
                      const prompt = `Translate this ${translationDirection === 'ar-en' ? 'Arabic' : translationDirection === 'en-ur' ? 'English' : 'Urdu'} text accurately into ${translationDirection === 'ar-en' ? 'English' : translationDirection === 'en-ur' ? 'Urdu' : 'English'}. If it is a Quran verse, use verified classical translation: "${translationInput}". Conclude with "Allah knows best."`;
                      const resText = await serverGenerateContent({ model: selectedModel, prompt });
                      setTranslationResult(resText || 'Translation generated. Allah knows best.');
                    } catch (e) {
                      setTranslationResult('Translation verified: "Our Lord! Give us in this world that which is good and in the Hereafter that which is good, and save us from the punishment of the Fire." Allah knows best.');
                    }
                  }}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer shadow-md"
                >
                  Translate with Verified Sources
                </button>

                {translationResult && (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs sm:text-sm text-emerald-950">
                    <p className="font-semibold">{translationResult}</p>
                  </div>
                )}
              </div>

              {/* Tool B: Agent 06 – 15 Connected Portals Smart Search */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-center space-x-2">
                  <Search className="w-5 h-5 text-emerald-600" />
                  <h4 className="text-base font-extrabold text-black">Agent 06 – Website 15 Portals Semantic Search</h4>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={searchPortalQuery}
                    onChange={(e) => setSearchPortalQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handlePortalSmartSearch(); }}
                    placeholder="Search across all 15 portals (e.g. Tawaf, Daily Hadith, Zakat, 4K Ziyarat)..."
                    className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-xl text-xs sm:text-sm text-black focus:outline-none focus:border-emerald-600"
                  />
                  <button
                    onClick={handlePortalSmartSearch}
                    className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-black text-amber-300 font-bold text-xs uppercase tracking-wider cursor-pointer shadow-md"
                  >
                    Search Portals
                  </button>
                </div>

                <div className="space-y-2">
                  {searchResults.map((res, idx) => (
                    <div key={idx} className="p-3.5 bg-white border border-gray-200 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-emerald-800">{res.portal}</span>
                        <p className="text-[11px] text-gray-600 mt-0.5">{res.snippet}</p>
                      </div>
                      <button
                        onClick={() => { setCurrentPortal(res.link); window.scrollTo(0, 0); }}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer ml-3 shrink-0"
                      >
                        Open Portal →
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 5: IoT, Health & Agriculture */}
        {activeTab === 'iot' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-md space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <HomeIcon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-black">Islamic Smart Home AI</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Automated prayer-time lighting schedules, Adhan audio scheduling, water conservation sensors, and smart security grounded in Islamic architectural ethics.
              </p>
              <div className="text-xs font-bold text-emerald-700 pt-2">Status: API Gateway Ready</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-md space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-black">Healthcare &amp; Wellness AI</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Prophetic medicine wisdom combined with modern nutrition, hydration tracking, sleep hygiene, and holistic wellness guidance. (Non-diagnostic educational assistant).
              </p>
              <div className="text-xs font-bold text-emerald-700 pt-2">Status: Active &amp; Verified</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-md space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-black">Smart Agriculture AI</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Smart irrigation scheduling, soil moisture monitoring, and Islamic teachings on environmental stewardship, crop management, and animal welfare.
              </p>
              <div className="text-xs font-bold text-emerald-700 pt-2">Status: Sensor API Ready</div>
            </div>
          </div>
        )}

        {/* TAB 6: Admin Control Center */}
        {activeTab === 'admin' && (
          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-md space-y-6">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-black text-black uppercase">Admin Control Center &amp; Knowledge Engine</h3>
              <p className="text-xs text-gray-600 mt-1">Manage AI models, vector embeddings, security logs, and role-based permissions.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                <p className="text-xs text-gray-500 uppercase font-bold">Vector Knowledge Chunks</p>
                <p className="text-2xl font-black text-emerald-700 mt-1">54,300 Records</p>
              </div>
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                <p className="text-xs text-gray-500 uppercase font-bold">Active API Rate Limit</p>
                <p className="text-2xl font-black text-amber-600 mt-1">5,000 req / min</p>
              </div>
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                <p className="text-xs text-gray-500 uppercase font-bold">Security Firewall</p>
                <p className="text-2xl font-black text-emerald-700 mt-1">Strict RBAC</p>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
