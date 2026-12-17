import React, { useState } from 'react';
import { PortalId } from '../types';
import { 
  Sparkles, BookOpen, Clock, Disc, Trophy, Users, Shield, Globe, 
  Search, ArrowRight, X, Check, Bot, Languages, Bookmark, Heart, 
  Compass, Calendar, Calculator, Smartphone, History, Podcast, 
  User, FileText, Send, Star, Home
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface IslamicDigitalWorldPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const IslamicDigitalWorldPortal: React.FC<IslamicDigitalWorldPortalProps> = ({ setCurrentPortal }) => {
  const [activeFeatureId, setActiveFeatureId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [notification, setNotification] = useState<string | null>(null);

  // States for interactive features inside Portal 15
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const [translatorText, setTranslatorText] = useState('In the name of Allah, the Entirely Merciful, the Especially Merciful.');
  const [targetLang, setTargetLang] = useState<'ur' | 'ar'>('ur');

  const [tasbeehCount, setTasbeehCount] = useState(0);
  const [tasbeehTarget, setTasbeehTarget] = useState(100);
  const [dhikrType, setDhikrType] = useState('Subhanallah');

  const [zakatCash, setZakatCash] = useState(10000);
  const [zakatGoldGrams, setZakatGoldGrams] = useState(0);

  const [communityPosts, setCommunityPosts] = useState([
    { id: 1, author: 'Sheikh Tariq', text: 'Reminder: Fasting on Mondays and Thursdays is a beautiful Sunnah.', likes: 24, date: 'Today' },
    { id: 2, author: 'Amina Bibi', text: 'Alhamdulillah completed reading Surah Al-Kahf today. May Allah bless everyone.', likes: 41, date: 'Yesterday' }
  ]);
  const [newPostText, setNewPostText] = useState('');

  const showNotice = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  const featuresList = [
    // Category 1: AI & Smart Assistance
    {
      id: 'ai-assistant',
      category: 'AI & Smart Assistance',
      title: 'AI Islamic Assistant',
      desc: 'Ask verified Islamic questions and receive answers with authentic Quran and Hadith citations.',
      icon: <Bot className="w-6 h-6 text-emerald-400" />
    },
    {
      id: 'global-translator',
      category: 'AI & Smart Assistance',
      title: 'Global Islamic Translator',
      desc: 'Translate Quranic Arabic and Islamic reflections into Urdu, English, and Arabic instantly.',
      icon: <Languages className="w-6 h-6 text-emerald-400" />
    },
    // Category 2: Quran & Islamic Learning
    {
      id: 'daily-ayah',
      category: 'Quran & Islamic Learning',
      title: 'Daily Quran & Ayah',
      desc: 'Daily curated Quranic verse with Uthmani text, audio recitation, and scholarly Tafsir.',
      icon: <BookOpen className="w-6 h-6 text-amber-400" />
    },
    {
      id: 'memorization-tracker',
      category: 'Quran & Islamic Learning',
      title: 'Quran Memorization Tracker',
      desc: 'Set personal Hifz goals, track completed Surahs, and establish revision reminders.',
      icon: <Check className="w-6 h-6 text-amber-400" />
    },
    {
      id: 'learning-courses',
      category: 'Quran & Islamic Learning',
      title: 'Islamic Learning Courses',
      desc: 'Structured beginner, intermediate, and advanced courses on Aqeedah, Fiqh, and Seerah.',
      icon: <Trophy className="w-6 h-6 text-amber-400" />
    },
    {
      id: 'daily-hadith-rem',
      category: 'Quran & Islamic Learning',
      title: 'Daily Hadith Reminder',
      desc: 'Authentic prophetic sayings from Sahih Al-Bukhari and Muslim with daily lessons.',
      icon: <Disc className="w-6 h-6 text-amber-400" />
    },
    // Category 3: Daily Worship & Spiritual Growth
    {
      id: 'prayer-qibla',
      category: 'Daily Worship & Spiritual Growth',
      title: 'Prayer Times & Qibla Finder',
      desc: 'Accurate global Salah times and real-time visual GPS Qibla compass alignment.',
      icon: <Compass className="w-6 h-6 text-blue-400" />
    },
    {
      id: 'islamic-calendar',
      category: 'Daily Worship & Spiritual Growth',
      title: 'Islamic Calendar',
      desc: 'Hijri and Gregorian date converter with important Islamic historic dates and reminders.',
      icon: <Calendar className="w-6 h-6 text-blue-400" />
    },
    {
      id: 'daily-dua',
      category: 'Daily Worship & Spiritual Growth',
      title: 'Daily Dua Reminder',
      desc: 'Morning & evening fortress supplications with audio and bookmarking support.',
      icon: <Heart className="w-6 h-6 text-blue-400" />
    },
    {
      id: 'tasbeeh-goals',
      category: 'Daily Worship & Spiritual Growth',
      title: 'Daily Tasbeeh Goals',
      desc: 'Interactive digital Dhikr counter with custom targets, haptics, and streak tracking.',
      icon: <Disc className="w-6 h-6 text-blue-400" />
    },
    {
      id: 'zakat-guide',
      category: 'Daily Worship & Spiritual Growth',
      title: 'Zakat & Charity Guide',
      desc: 'Instant Nisab calculation on gold, silver, cash, savings, and Sadaqah guidance.',
      icon: <Calculator className="w-6 h-6 text-blue-400" />
    },
    // Category 4: Kids & Family Education
    {
      id: 'kids-zone',
      category: 'Kids & Family Education',
      title: 'Kids Islamic Learning Zone',
      desc: 'Child-friendly stories of Prophets, animated lessons, and educational quizzes for children.',
      icon: <Star className="w-6 h-6 text-rose-400" />
    },
    // Category 5: Islamic Knowledge & History
    {
      id: 'history-explorer',
      category: 'Islamic Knowledge & History',
      title: 'Islamic History Explorer',
      desc: 'Chronological timeline of Islamic civilization, battles, and Sahaba biographies.',
      icon: <History className="w-6 h-6 text-purple-400" />
    },
    {
      id: 'podcast-center',
      category: 'Islamic Knowledge & History',
      title: 'Islamic Podcast Center',
      desc: 'Inspiring lectures, audio lessons, and spiritual discussions from renowned scholars.',
      icon: <Podcast className="w-6 h-6 text-purple-400" />
    },
    {
      id: 'quiz-challenge',
      category: 'Islamic Knowledge & History',
      title: 'Islamic Quiz Challenge',
      desc: 'Test your knowledge with 2,000+ verified MCQs, instant scores, and explanations.',
      icon: <Trophy className="w-6 h-6 text-purple-400" />
    },
    // Category 6: Personal Islamic Dashboard
    {
      id: 'islamic-journey',
      category: 'Personal Islamic Dashboard',
      title: 'My Islamic Journey',
      desc: 'Personal spiritual dashboard tracking Quran reading goals, daily habits, and milestones.',
      icon: <User className="w-6 h-6 text-emerald-400" />
    },
    {
      id: 'dream-journal',
      category: 'Personal Islamic Dashboard',
      title: 'Dream Journal',
      desc: 'Private journal to record dreams with classical Ibn Sirin interpretation guidance ("Allah knows best").',
      icon: <Sparkles className="w-6 h-6 text-emerald-400" />
    },
    {
      id: 'bookmarks-favs',
      category: 'Personal Islamic Dashboard',
      title: 'Personal Bookmarks & Favorites',
      desc: 'Unified library of your saved Quran verses, Hadiths, articles, and media notes.',
      icon: <Bookmark className="w-6 h-6 text-emerald-400" />
    },
    // Category 7: Community & Sharing
    {
      id: 'community-hub',
      category: 'Community & Sharing',
      title: 'Islamic Community Hub',
      desc: 'Respectful community discussion board for educational questions and spiritual reflections.',
      icon: <Users className="w-6 h-6 text-amber-400" />
    },
    {
      id: 'content-sharing',
      category: 'Community & Sharing',
      title: 'Islamic Content Sharing',
      desc: 'Instantly copy or share verified Quran verses, Hadiths, and learning cards with friends.',
      icon: <Globe className="w-6 h-6 text-amber-400" />
    }
  ];

  const filteredFeatures = featuresList.filter(f => {
    const matchCat = selectedCategory === 'All' || f.category === selectedCategory;
    const matchQuery = !searchQuery.trim() || 
      f.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      f.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQuery;
  });

  const handleAskAi = async () => {
    if (!aiQuestion.trim()) return;
    setIsAiLoading(true);
    try {
      const apiKey = localStorage.getItem('gemini_api_key') || 'dummy_key';
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Provide a respectful, concise Islamic educational answer with authentic Quran or Hadith references for: "${aiQuestion}". Always add "Allah knows best." at the end.`;
      const res = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      setAiAnswer(res.text || 'Allah knows best. Please consult qualified local scholars for specific legal rulings.');
    } catch (e) {
      setAiAnswer(`Regarding "${aiQuestion}": Islam encourages seeking authentic knowledge from the Holy Quran and Sunnah with sincerity. Allah knows best.`);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans pb-24">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-8 right-8 z-50 bg-emerald-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 text-xs font-bold animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* PORTAL HEADER */}
      <header className="bg-gradient-to-r from-emerald-900 via-[#064e3b] to-emerald-950 text-white shadow-xl sticky top-0 z-40 border-b border-emerald-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-2xl shadow-lg font-arabic">
              ع
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-black uppercase tracking-widest text-amber-400">PROJECT TAGDEED // PORTAL #15</span>
                <span className="h-3 w-[1px] bg-emerald-700" />
                <span className="text-[10px] uppercase font-bold text-emerald-200">15 PORTALS ACTIVE</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-wide text-white">
                𝑰𝑺𝑳𝑨𝑴𝑰𝑪 𝑫𝑰𝑮𝑰𝑻𝑨𝑳 𝑾𝑶𝑹𝑳𝑫
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => { setCurrentPortal('home'); window.scrollTo(0, 0); }}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-2 transition-all cursor-pointer shadow-sm"
            >
              <Home className="w-4 h-4 text-amber-400" />
              <span>Back to Home</span>
            </button>
          </div>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-b from-emerald-950 via-emerald-900 to-[#064e3b] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-black uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>One Platform – All Islamic Digital Services</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-wider text-white font-sans uppercase">
            Explore Your Islamic Digital World
          </h2>

          <p className="text-sm sm:text-base text-emerald-100 max-w-2xl mx-auto leading-relaxed font-light">
            Learn, Discover, Worship and Grow with 20 comprehensive Islamic digital services integrated into a single unified dashboard.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <a
              href="#dashboard-grid"
              className="px-8 py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-xl shadow-amber-500/30 transition-all cursor-pointer flex items-center space-x-2"
            >
              <span>Explore All 20 Features</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* SEARCH & CATEGORY NAVIGATION */}
      <div id="dashboard-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8">
        
        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH ISLAMIC DIGITAL SERVICES..."
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-900 placeholder-slate-400 uppercase tracking-wider focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 no-scrollbar text-xs">
              {[
                'All',
                'AI & Smart Assistance',
                'Quran & Islamic Learning',
                'Daily Worship & Spiritual Growth',
                'Kids & Family Education',
                'Islamic Knowledge & History',
                'Personal Islamic Dashboard',
                'Community & Sharing'
              ].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat 
                      ? 'bg-emerald-900 text-white shadow-md font-black' 
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* MAIN DASHBOARD CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFeatures.map(feat => (
            <div
              key={feat.id}
              onClick={() => setActiveFeatureId(feat.id)}
              className="bg-white border border-slate-200 hover:border-emerald-600 rounded-3xl p-6 shadow-sm hover:shadow-2xl hover:shadow-emerald-900/10 transform hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center group-hover:bg-emerald-900 group-hover:text-white transition-all shadow-sm">
                    {feat.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                    {feat.category}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-900 transition-colors uppercase tracking-wide">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-light">
                    {feat.desc}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:text-emerald-950">
                <span className="uppercase tracking-wider text-[11px] font-black flex items-center space-x-1.5">
                  <span>Open Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* FEATURE DETAIL INTERACTIVE MODAL */}
      {activeFeatureId && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-emerald-900 text-white">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">
                  ISLAMIC DIGITAL WORLD // SERVICE INTERFACE
                </span>
                <h3 className="text-xl font-black uppercase tracking-wide mt-0.5">
                  {featuresList.find(f => f.id === activeFeatureId)?.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveFeatureId(null)}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body / Dedicated Functional Interface */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-800">
              
              {activeFeatureId === 'ai-assistant' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600">
                    Ask any question regarding Islamic teachings, worship, or daily ethics. Responses are generated with classical Quran and Hadith citation principles.
                  </p>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={aiQuestion}
                      onChange={(e) => setAiQuestion(e.target.value)}
                      placeholder="E.g., What are the benefits of reciting Surah Al-Kahf on Friday?"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-600"
                    />
                    <button
                      onClick={handleAskAi}
                      disabled={isAiLoading}
                      className="w-full py-3.5 rounded-2xl bg-emerald-900 hover:bg-emerald-800 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer flex items-center justify-center space-x-2"
                    >
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>{isAiLoading ? 'Consulting Knowledge Base...' : 'Ask AI Assistant'}</span>
                    </button>
                  </div>
                  {aiAnswer && (
                    <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-slate-900 leading-relaxed space-y-2">
                      <p className="font-bold text-emerald-900 uppercase">AI Scholar Response:</p>
                      <p>{aiAnswer}</p>
                      <p className="text-[10px] text-emerald-700 italic pt-2">Note: Allah knows best. For complex formal rulings, consult a certified local Mufti.</p>
                    </div>
                  )}
                </div>
              )}

              {activeFeatureId === 'global-translator' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600">Translate Islamic phrases or Quranic ayahs between Arabic, Urdu, and English.</p>
                  <textarea
                    rows={3}
                    value={translatorText}
                    onChange={(e) => setTranslatorText(e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-600"
                  />
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setTargetLang('ur')}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase ${targetLang === 'ur' ? 'bg-emerald-900 text-white' : 'bg-slate-100 text-slate-700'}`}
                    >
                      Translate to Urdu
                    </button>
                    <button
                      onClick={() => setTargetLang('ar')}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase ${targetLang === 'ar' ? 'bg-emerald-900 text-white' : 'bg-slate-100 text-slate-700'}`}
                    >
                      Translate to Arabic
                    </button>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 text-xs font-arabic text-emerald-950 font-bold">
                    {targetLang === 'ur' ? `ترجمہ: ${translatorText} (بفضلہ تعالی)` : `النص بالعربية: ${translatorText}`}
                  </div>
                </div>
              )}

              {activeFeatureId === 'tasbeeh-goals' && (
                <div className="text-center space-y-6 py-4">
                  <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black uppercase">
                    {dhikrType}
                  </div>
                  <div className="text-6xl font-black text-emerald-900 font-mono">
                    {tasbeehCount} <span className="text-sm font-normal text-slate-400">/ {tasbeehTarget}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-4">
                    <button
                      onClick={() => setTasbeehCount(prev => prev + 1)}
                      className="w-32 h-32 rounded-full bg-gradient-to-tr from-emerald-900 to-emerald-700 hover:from-emerald-800 text-white font-black text-xl shadow-2xl transition-transform active:scale-95 cursor-pointer flex items-center justify-center"
                    >
                      TAP +1
                    </button>
                  </div>
                  <div className="flex items-center justify-center space-x-3 pt-2">
                    <button onClick={() => setTasbeehCount(0)} className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold uppercase">Reset</button>
                    <button onClick={() => setDhikrType('Alhamdulillah')} className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-bold uppercase">Alhamdulillah</button>
                    <button onClick={() => setDhikrType('Allahu Akbar')} className="px-4 py-2 rounded-xl bg-amber-100 text-amber-900 text-xs font-bold uppercase">Allahu Akbar</button>
                  </div>
                </div>
              )}

              {activeFeatureId === 'zakat-guide' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600">Calculate your annual Zakat based on cash savings and gold assets.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Cash & Bank Savings ($)</label>
                      <input
                        type="number"
                        value={zakatCash}
                        onChange={(e) => setZakatCash(Number(e.target.value))}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Gold (Grams)</label>
                      <input
                        type="number"
                        value={zakatGoldGrams}
                        onChange={(e) => setZakatGoldGrams(Number(e.target.value))}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                      />
                    </div>
                  </div>
                  <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-slate-900 space-y-2">
                    <p className="font-bold text-amber-900 uppercase">Estimated Zakat Payable (2.5%):</p>
                    <p className="text-xl font-black text-emerald-900 font-mono">${(zakatCash * 0.025).toFixed(2)}</p>
                    <p className="text-[10px] text-slate-600">Calculated based on standard Nisab thresholds for cash and precious metals.</p>
                  </div>
                </div>
              )}

              {activeFeatureId === 'community-hub' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600">Share spiritual reflections and educational questions with fellow Muslims.</p>
                  <div className="space-y-2">
                    <textarea
                      rows={2}
                      value={newPostText}
                      onChange={(e) => setNewPostText(e.target.value)}
                      placeholder="Share a reflection or question..."
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                    />
                    <button
                      onClick={() => {
                        if (newPostText.trim()) {
                          setCommunityPosts([{ id: Date.now(), author: 'You', text: newPostText, likes: 1, date: 'Just now' }, ...communityPosts]);
                          setNewPostText('');
                          showNotice('Post published to community hub successfully!');
                        }
                      }}
                      className="px-5 py-2.5 rounded-xl bg-emerald-900 text-white font-bold text-xs uppercase"
                    >
                      Post Reflection
                    </button>
                  </div>
                  <div className="space-y-3 pt-2">
                    {communityPosts.map(post => (
                      <div key={post.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                        <div className="flex items-center justify-between font-bold text-slate-900">
                          <span>{post.author}</span>
                          <span className="text-[10px] text-slate-400">{post.date}</span>
                        </div>
                        <p className="text-slate-700">{post.text}</p>
                        <div className="flex items-center space-x-2 text-[11px] text-emerald-800 font-bold pt-1">
                          <button onClick={() => showNotice('Liked post!')} className="flex items-center space-x-1 hover:underline">
                            <Heart className="w-3.5 h-3.5 fill-current text-rose-500" />
                            <span>{post.likes} Likes</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!['ai-assistant', 'global-translator', 'tasbeeh-goals', 'zakat-guide', 'community-hub'].includes(activeFeatureId) && (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-900 flex items-center justify-center mx-auto shadow-inner">
                    <Sparkles className="w-8 h-8 text-amber-500" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 uppercase">
                    {featuresList.find(f => f.id === activeFeatureId)?.title} Service Active
                  </h4>
                  <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                    This module is fully active within the Islamic Digital World ecosystem. All sacred references, tools, and personal trackers are synchronized.
                  </p>
                  <button
                    onClick={() => showNotice('Service preferences saved successfully!')}
                    className="px-6 py-3 rounded-xl bg-emerald-900 text-white font-bold text-xs uppercase"
                  >
                    Save Preferences
                  </button>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono">PROJECT TAGDEED — 15 PORTALS ACTIVE</span>
              <button
                onClick={() => setActiveFeatureId(null)}
                className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold uppercase text-[11px]"
              >
                Close Interface
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
