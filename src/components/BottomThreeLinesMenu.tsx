import React, { useState } from 'react';
import { PortalId } from '../types';
import { 
  Menu, X, Search, Globe, Video, BookOpen, Quote, ShieldCheck, 
  Disc, Clock, Calculator, Trophy, Bot, Sparkles, Smartphone, 
  Download, ArrowRight, Building2, Compass, Heart, HelpCircle, Mail, Info
} from 'lucide-react';

interface BottomThreeLinesMenuProps {
  setCurrentPortal: (portal: PortalId) => void;
  pageName?: string;
  externalIsOpen?: boolean;
  onExternalClose?: () => void;
}

export const BottomThreeLinesMenu: React.FC<BottomThreeLinesMenuProps> = ({ 
  setCurrentPortal, 
  pageName = 'Page',
  externalIsOpen,
  onExternalClose
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const setIsOpen = (val: boolean) => {
    if (onExternalClose && !val) onExternalClose();
    setInternalIsOpen(val);
  };
  const [searchQuery, setSearchQuery] = useState('');

  const menuItems: { id: PortalId; label: string; desc: string; icon: React.ReactNode; category: string }[] = [
    { id: 'islamic-apps-content', label: 'Islamic App for Islamic Content', desc: 'Verified Play Store Apps & Direct APK Download', icon: <Smartphone className="w-4 h-4 text-white" />, category: 'apps' },
    { id: 'live-kaaba', label: 'Live Kaaba 24/7', desc: 'Masjid al-Haram, Makkah Live Stream', icon: <Video className="w-4 h-4 text-white animate-pulse" />, category: 'sanctuaries' },
    { id: 'live-madinah', label: 'Live Madinah 24/7', desc: 'Masjid Nabawi, Madinah Live Stream', icon: <Video className="w-4 h-4 text-white animate-pulse" />, category: 'sanctuaries' },
    { id: 'makkah-madinah-hub', label: 'Makkah & Madinah Hub', desc: 'Dual Sanctuaries & Sacred Landmarks', icon: <Building2 className="w-4 h-4 text-white" />, category: 'sanctuaries' },
    { id: 'madinah-munawwarah-hub', label: 'Madinah 25 Portals Hub', desc: 'Complete Historical Ziyarat Sites', icon: <Building2 className="w-4 h-4 text-white" />, category: 'sanctuaries' },
    { id: 'three-kaaba', label: '3D Interactive Kaaba', desc: 'WebGL 3D Kaaba Studio Model', icon: <Sparkles className="w-4 h-4 text-white" />, category: 'sanctuaries' },
    { id: 'hajj-umrah-guide', label: 'Hajj & Umrah Guide', desc: 'Step-by-step Pilgrimage Instructions', icon: <Compass className="w-4 h-4 text-white" />, category: 'sanctuaries' },

    { id: 'quran', label: 'Holy Quran (114 Surahs)', desc: 'Arabic text, translations & audio reciters', icon: <BookOpen className="w-4 h-4 text-white" />, category: 'quran' },
    { id: 'quran-video-portal', label: 'Holy Quran Video Portal', desc: 'All 114 Surahs YouTube Video Recitations & Tajweed', icon: <Video className="w-4 h-4 text-white animate-pulse" />, category: 'quran' },
    { id: 'tilawat', label: 'Imam Tilawat Audio Vault', desc: 'High-fidelity Tilawat Recitations', icon: <Sparkles className="w-4 h-4 text-white" />, category: 'quran' },
    { id: 'eid', label: 'Eid & Al-Sudais Audio', desc: 'Eid Celebrations & Haram Archives', icon: <Sparkles className="w-4 h-4 text-white" />, category: 'quran' },

    { id: 'daily-islamic-quote', label: 'Daily Islamic Quote (Gemini)', desc: 'AI Quranic Ayah & Sahih Hadith Reflection', icon: <Quote className="w-4 h-4 text-white" />, category: 'hadith' },
    { id: 'hadith', label: '10,000 Verified Hadiths', desc: 'Kutub al-Sittah Hadith Compendiums', icon: <BookOpen className="w-4 h-4 text-white" />, category: 'hadith' },
    { id: 'daily-hadith', label: 'Daily Hadith Scholar', desc: 'Authentic Daily Hadiths with Commentary', icon: <Sparkles className="w-4 h-4 text-white" />, category: 'hadith' },
    { id: 'hisnul-muslim', label: 'Hisnul Muslim (حصن المسلم)', desc: 'Daily Morning & Evening Azkar', icon: <ShieldCheck className="w-4 h-4 text-white" />, category: 'hadith' },
    { id: 'tasbeeh', label: 'Digital Tasbeeh Counter', desc: 'Custom Targets & Haptic Feedback', icon: <Disc className="w-4 h-4 text-white" />, category: 'hadith' },
    { id: 'prayer-times', label: 'Prayer Times & Qibla', desc: 'Worldwide Timetables & GPS Compass', icon: <Clock className="w-4 h-4 text-white" />, category: 'hadith' },
    { id: 'zakat', label: 'Zakat Calculator', desc: 'Gold, Silver, Cash & Business Assets', icon: <Calculator className="w-4 h-4 text-white" />, category: 'hadith' },

    { id: 'islamic-mcq-portal', label: '10,000+ MCQs & AI Generator', desc: 'Islamic Knowledge Exam Engine', icon: <Trophy className="w-4 h-4 text-white" />, category: 'ai' },
    { id: 'ai-chat', label: 'Gemini AI Islamic Scholar', desc: 'Multi-turn Authenticated Fiqh Assistant', icon: <Bot className="w-4 h-4 text-white" />, category: 'ai' },
    { id: 'islamic-100-features', label: '100+ Islamic Features', desc: 'Comprehensive Islamic Encyclopedia', icon: <Sparkles className="w-4 h-4 text-white" />, category: 'ai' },
    { id: 'quiz', label: 'Islamic Quiz Challenge', desc: 'Interactive 100-Question Quizzes', icon: <Trophy className="w-4 h-4 text-white" />, category: 'ai' },
    { id: 'qa-mcq-hub', label: '100+ Q&A Hub', desc: 'Authenticated Question & Answer Hub', icon: <BookOpen className="w-4 h-4 text-white" />, category: 'ai' },
    { id: 'ai-dream', label: 'AI Dream Interpreter', desc: 'Classical Ibn Sirin Principles', icon: <Sparkles className="w-4 h-4 text-white" />, category: 'ai' },
    { id: 'all-portals-live', label: 'All Portals Live Directory (40+)', desc: 'Complete Directory of All Islamic Portals', icon: <Globe className="w-4 h-4 text-white" />, category: 'ai' },
  ];

  const filteredItems = searchQuery.trim()
    ? menuItems.filter(item => 
        item.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.desc.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : menuItems;

  const handleSelect = (id: PortalId) => {
    setCurrentPortal(id);
    setIsOpen(false);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      {/* Three Lines Bottom Active Banner / Trigger Bar */}
      <div className="bg-[#111111] border border-neutral-800 border-l-4 border-l-white rounded-md p-4 sm:p-5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5 text-left">
          <button
            onClick={() => setIsOpen(true)}
            className="w-12 h-12 rounded-md bg-white hover:bg-neutral-200 text-black flex flex-col items-center justify-center space-y-1 shadow-md transition-all shrink-0 cursor-pointer group"
            title="Open Three Lines Navigation Menu"
          >
            <div className="w-5 h-0.5 bg-white rounded-full group-hover:scale-x-110 transition-transform" />
            <div className="w-5 h-0.5 bg-white rounded-full group-hover:scale-x-110 transition-transform" />
            <div className="w-5 h-0.5 bg-white rounded-full group-hover:scale-x-110 transition-transform" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-white">
                THREE LINES ACTIVE MENU // {pageName.toUpperCase()} BOTTOM
              </span>
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            </div>
            <h4 className="text-sm sm:text-base font-black text-white uppercase tracking-wider">
              Access All 40+ Islamic Portals & Direct Links
            </h4>
            <p className="text-xs text-neutral-400">
              Tap the three lines button to open the full interactive navigation drawer and quick directory.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 w-full sm:w-auto justify-end">
          <button
            onClick={() => setCurrentPortal('downloads')}
            className="px-4 py-2.5 rounded-md bg-neutral-900 border border-neutral-700 hover:border-white text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all shadow-sm cursor-pointer"
            title="Open App Download System"
          >
            <Download className="w-3.5 h-3.5 text-white" />
            <span>DOWNLOAD APP (APK)</span>
          </button>

          <button
            onClick={() => setIsOpen(true)}
            className="px-5 py-2.5 rounded-md bg-white hover:bg-neutral-200 text-black text-xs font-black uppercase tracking-widest flex items-center space-x-2 shadow-md transition-all cursor-pointer"
          >
            <Menu className="w-4 h-4" />
            <span>OPEN THREE LINES MENU</span>
          </button>
        </div>
      </div>

      {/* Full Three Lines Navigation Drawer / Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn">
          <div className="bg-[#0f0f0f] border border-neutral-800 border-t-4 border-t-red-600 rounded-lg max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-white">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-md bg-white text-black text-white flex flex-col items-center justify-center space-y-1">
                  <div className="w-4 h-0.5 bg-white rounded-full" />
                  <div className="w-4 h-0.5 bg-white rounded-full" />
                  <div className="w-4 h-0.5 bg-white rounded-full" />
                </div>
                <div>
                  <h3 className="text-lg font-black uppercase tracking-widest text-white">
                    THREE LINES MENU // ALL 40+ PORTALS
                  </h3>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider">
                    Quick Navigation & Official App Download
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 rounded-md bg-[#161616] border border-neutral-700 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Direct Official App Download Banner inside Drawer */}
            <div className="bg-[#161616] border border-neutral-800 border-l-4 border-l-white p-4 rounded-md flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-md bg-white text-black/20 text-white">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-black text-white uppercase tracking-wider">
                    Khana Kaba Official Android App (APK)
                  </p>
                  <p className="text-[10px] text-neutral-400">
                    Direct high-speed APK download powered by Median.co
                  </p>
                </div>
              </div>
              <button
                onClick={() => { setCurrentPortal('downloads'); setIsOpen(false); }}
                className="px-5 py-2.5 rounded-md bg-white hover:bg-neutral-200 text-black text-xs font-black uppercase tracking-wider flex items-center space-x-2 transition-all shadow-md shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>OPEN DOWNLOAD SYSTEM</span>
              </button>
            </div>

            {/* Search Input inside Drawer */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH PORTAL DIRECTORY..."
                className="w-full pl-11 pr-4 py-3 bg-[#161616] border border-neutral-700 rounded-md text-xs font-bold uppercase tracking-wider text-white placeholder-neutral-500 focus:outline-none focus:border-red-600"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-3 text-[10px] text-neutral-400 hover:text-white font-bold"
                >
                  CLEAR
                </button>
              )}
            </div>

            {/* Portals Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[50vh] overflow-y-auto pr-1">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className="w-full text-left p-3.5 rounded-md bg-[#141414] border border-neutral-800 hover:border-white hover:bg-[#1a1a1a] transition-all flex flex-col justify-between space-y-2 group cursor-pointer"
                >
                  <div className="flex items-center space-x-2.5">
                    <div className="p-1.5 rounded-md bg-[#1f1f1f] text-white shrink-0">
                      {item.icon}
                    </div>
                    <span className="text-xs font-black uppercase tracking-wider text-neutral-200 group-hover:text-white truncate">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-[10px] text-neutral-400 line-clamp-2">
                    {item.desc}
                  </p>
                </button>
              ))}
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
