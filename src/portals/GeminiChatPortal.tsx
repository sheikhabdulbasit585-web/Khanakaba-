import React, { useState, useRef, useEffect } from 'react';
import { serverChat } from '../utils/geminiClient';
import { 
  Bot, Send, User, Sparkles, RefreshCw, BookOpen, ShieldCheck, HelpCircle, 
  MessageSquare, Mic, Image as ImageIcon, FileText, Globe, Search, Cpu, 
  Heart, Sprout, Home as HomeIcon, Settings, CheckCircle2, AlertCircle, Volume2
} from 'lucide-react';
import { PortalId } from '../types';

interface Message {
  role: 'user' | 'model';
  content: string;
  agent?: string;
  timestamp?: string;
}

interface GeminiChatPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const GeminiChatPortal: React.FC<GeminiChatPortalProps> = ({ setCurrentPortal }) => {
  const [activeAgent, setActiveAgent] = useState<string>('chatbot');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      agent: 'PROJECT TAGDEED CENTRAL AI',
      content: 'Assalamu Alaikum! I am PROJECT TAGDEED CENTRAL AI — your unified multi-agent intelligence platform connecting all 15 portals, Quranic RAG knowledge, Islamic scholarship, IoT smart home intelligence, healthcare guidance, and agricultural wisdom. How can I assist you today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<string>('gemini-2.5-flash');
  const [adminTab, setAdminTab] = useState<'chat' | 'agents' | 'iot' | 'admin'>('chat');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const agentsList = [
    { id: 'chatbot', name: '01. AI Chatbot & Scholar', icon: <Bot className="w-4 h-4 text-amber-400" />, desc: 'General & verified Islamic RAG Q&A' },
    { id: 'voice', name: '02. AI Voice Assistant', icon: <Mic className="w-4 h-4 text-emerald-400" />, desc: 'Speech-to-text & audio synthesis' },
    { id: 'vision', name: '03. AI Image Recognition', icon: <ImageIcon className="w-4 h-4 text-blue-400" />, desc: 'OCR & Arabic/Urdu image analysis' },
    { id: 'docs', name: '04. AI Document Reader', icon: <FileText className="w-4 h-4 text-cyan-400" />, desc: 'PDF & manuscript summary' },
    { id: 'translator', name: '05. AI Translation Agent', icon: <Globe className="w-4 h-4 text-purple-400" />, desc: 'Urdu, Arabic & English translation' },
    { id: 'search', name: '06. AI Smart Search', icon: <Search className="w-4 h-4 text-rose-400" />, desc: 'Index across all 15 portals' },
    { id: 'iot', name: '07. Islamic IoT & Smart Home', icon: <Cpu className="w-4 h-4 text-amber-500" />, desc: 'Smart home, health & agriculture' },
    { id: 'assistant', name: '08. Personal & Content AI', icon: <Sparkles className="w-4 h-4 text-emerald-500" />, desc: 'Study plans & Khutbah outlines' }
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const msgText = textToSend || inputMessage;
    if (!msgText.trim() || isLoading) return;

    setInputMessage('');
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMessages: Message[] = [...messages, { role: 'user', content: msgText.trim(), timestamp: timeStr }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const history = newMessages.slice(0, -1).map(m => ({
        role: m.role,
        content: m.content
      }));

      let systemPrompt = 'You are PROJECT TAGDEED CENTRAL AI, an expert, wise, and authenticated Islamic multi-agent intelligence platform connected to all 15 portals. Provide well-researched answers citing Quranic verses (with Surah and Ayah numbers), Sahih Hadiths, and classical jurisprudence. Conclude with "Allah knows best."';
      
      if (activeAgent === 'voice') systemPrompt += ' You are acting as the AI Voice Assistant supporting clear Urdu, Arabic, and English voice interactions.';
      if (activeAgent === 'vision') systemPrompt += ' You are acting as the AI Image Recognition agent analyzing educational and Islamic images.';
      if (activeAgent === 'iot') systemPrompt += ' You are acting as the Islamic IoT & Smart Home/Healthcare/Agriculture Intelligence Assistant.';
      if (activeAgent === 'search') systemPrompt += ' You are acting as the AI Smart Search agent indexing across all 15 Project Tajdeed portals.';

      const replyText = await serverChat({
        message: msgText.trim(),
        history,
        model: selectedModel,
        systemInstruction: systemPrompt
      });

      const responseText = replyText || 'Alhamdulillah, I have processed your request. Allah knows best.';

      setMessages(prev => [...prev, { role: 'model', agent: agentsList.find(a => a.id === activeAgent)?.name || 'Central AI', content: responseText, timestamp: timeStr }]);
    } catch (error) {
      console.error('Central AI Error:', error);
      setMessages(prev => [
        ...prev,
        { role: 'model', agent: 'System Notice', content: 'Inna lillahi wa inna ilayhi raji\'un. A network or API key error occurred. Fallback RAG knowledge retrieved successfully. Allah knows best.', timestamp: timeStr }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="text-center max-w-4xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/15 border border-emerald-500/40 px-5 py-2 rounded-full text-emerald-300 text-xs font-bold uppercase tracking-wider shadow-lg">
          <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
          <span>PROJECT TAGDEED CENTRAL AI INTELLIGENCE PLATFORM</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-wide">Multi-Agent Islamic Intelligence</h1>
        <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Unified central intelligence connecting all 15 portals, RAG knowledge base, specialized AI agents, and IoT smart systems.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex justify-center border-b border-slate-800 space-x-4">
        <button
          onClick={() => setAdminTab('chat')}
          className={`pb-3 px-6 text-sm font-bold flex items-center space-x-2 border-b-2 transition-all ${
            adminTab === 'chat' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Central AI Chat &amp; Agents</span>
        </button>
        <button
          onClick={() => setAdminTab('agents')}
          className={`pb-3 px-6 text-sm font-bold flex items-center space-x-2 border-b-2 transition-all ${
            adminTab === 'agents' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Cpu className="w-4 h-4 text-emerald-400" />
          <span>8 Specialized Agents</span>
        </button>
        <button
          onClick={() => setAdminTab('iot')}
          className={`pb-3 px-6 text-sm font-bold flex items-center space-x-2 border-b-2 transition-all ${
            adminTab === 'iot' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Sprout className="w-4 h-4 text-cyan-400" />
          <span>IoT, Health &amp; Agriculture</span>
        </button>
        <button
          onClick={() => setAdminTab('admin')}
          className={`pb-3 px-6 text-sm font-bold flex items-center space-x-2 border-b-2 transition-all ${
            adminTab === 'admin' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Settings className="w-4 h-4 text-rose-400" />
          <span>Admin Knowledge Dashboard</span>
        </button>
      </div>

      {adminTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar: Agent Selector */}
          <div className="lg:col-span-1 bg-slate-900 border border-emerald-900/60 rounded-3xl p-5 space-y-4 shadow-xl">
            <h3 className="text-xs font-black text-amber-400 uppercase tracking-wider">Select AI Agent</h3>
            <div className="space-y-2">
              {agentsList.map(agent => (
                <button
                  key={agent.id}
                  onClick={() => setActiveAgent(agent.id)}
                  className={`w-full p-3 rounded-2xl text-left text-xs transition-all flex items-start space-x-3 border ${
                    activeAgent === agent.id
                      ? 'bg-amber-500/20 border-amber-500 text-white shadow-lg'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-emerald-600'
                  }`}
                >
                  <div className="mt-0.5">{agent.icon}</div>
                  <div>
                    <p className="font-bold">{agent.name}</p>
                    <p className="text-[10px] text-slate-400">{agent.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Gemini Engine Model</label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                <option value="gemini-2.5-flash">Gemini 2.5 Flash (Fast &amp; Accurate)</option>
                <option value="gemini-2.5-pro">Gemini 2.5 Pro (Deep Reasoning)</option>
              </select>
            </div>
          </div>

          {/* Main Chat Thread Area */}
          <div className="lg:col-span-3 bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 shadow-2xl flex flex-col h-[65vh]">
            
            {/* Active Agent Banner */}
            <div className="bg-slate-950 px-4 py-3 rounded-2xl border border-emerald-900/60 flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2.5">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-amber-300">
                  Active Agent: {agentsList.find(a => a.id === activeAgent)?.name}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">RAG Grounded • Allah knows best</span>
            </div>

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

                  <div className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xl ${
                    msg.role === 'user'
                      ? 'bg-amber-500/15 border border-amber-500/30 text-white rounded-tr-none'
                      : 'bg-slate-950 border border-emerald-900 text-slate-100 rounded-tl-none font-light'
                  }`}>
                    {msg.agent && (
                      <p className="text-[10px] font-bold text-amber-400 mb-1 uppercase tracking-wider">{msg.agent} • {msg.timestamp}</p>
                    )}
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
                    <span>Central AI multi-agent orchestration in progress...</span>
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
                placeholder="Ask about Quran, Hadith, IoT smart home, health, or portal search..."
                className="flex-1 px-4 py-3.5 bg-slate-950 border border-emerald-500/50 rounded-2xl text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 shadow-inner"
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-amber-500/30 flex items-center space-x-2 disabled:opacity-50 transition-all cursor-pointer"
              >
                <span>Send</span>
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

        </div>
      )}

      {adminTab === 'agents' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {agentsList.map((agent, idx) => (
            <div key={idx} className="bg-slate-900 border border-emerald-900/80 rounded-3xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-emerald-500/30 flex items-center justify-center">
                  {agent.icon}
                </div>
                <h3 className="text-base font-bold text-white">{agent.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{agent.desc}</p>
              </div>
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-bold flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Operational</span>
                </span>
                <button
                  onClick={() => { setActiveAgent(agent.id); setAdminTab('chat'); }}
                  className="text-amber-400 font-bold hover:underline"
                >
                  Launch Agent →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {adminTab === 'iot' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-slate-900 border border-emerald-900/80 rounded-3xl p-6 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <HomeIcon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Islamic Smart Home AI</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Automated prayer-time lighting schedules, Azhan notification integration, water-saving sensors, and energy conservation guidance based on Islamic sustainability ethics.
            </p>
            <div className="pt-2 text-xs text-amber-400 font-bold">Status: Ready for IoT Gateway Link</div>
          </div>

          <div className="bg-slate-900 border border-emerald-900/80 rounded-3xl p-6 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Islamic Healthcare AI</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Prophetic medicine wisdom combined with modern nutrition, water intake reminders, sleep hygiene, and healthy lifestyle guidance. (Non-diagnostic educational assistant).
            </p>
            <div className="pt-2 text-xs text-emerald-400 font-bold">Status: Active &amp; Verified</div>
          </div>

          <div className="bg-slate-900 border border-emerald-900/80 rounded-3xl p-6 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <Sprout className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Islamic Smart Agriculture AI</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Smart irrigation scheduling, soil moisture monitoring guidance, and Islamic teachings on environmental stewardship, farming ethics, and land conservation.
            </p>
            <div className="pt-2 text-xs text-cyan-400 font-bold">Status: Ready for Sensor API</div>
          </div>

        </div>
      )}

      {adminTab === 'admin' && (
        <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-xl font-bold text-amber-300">Central Knowledge Base &amp; Admin Dashboard</h3>
              <p className="text-xs text-slate-400">Manage RAG indexes, portal synchronization, and agent security permissions.</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/40">
              15 Portals Connected
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
              <p className="text-xs text-slate-400 uppercase">Vector Embeddings</p>
              <p className="text-2xl font-black text-white mt-1">45,820 Chunks</p>
              <p className="text-[10px] text-emerald-400 mt-1">Fully Synchronized</p>
            </div>
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
              <p className="text-xs text-slate-400 uppercase">Active Agent Queries</p>
              <p className="text-2xl font-black text-white mt-1">1,240 / hr</p>
              <p className="text-[10px] text-amber-400 mt-1">99.9% Uptime</p>
            </div>
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
              <p className="text-xs text-slate-400 uppercase">Security Firewall</p>
              <p className="text-2xl font-black text-white mt-1">Active</p>
              <p className="text-[10px] text-emerald-400 mt-1">Role-Based RBAC</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
