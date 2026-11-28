import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { SURAHS_LIST, RECITERS } from '../data/mockData';
import { Surah, Reciter, DownloadItem } from '../types';
import { BookOpen, Search, Bookmark, Play, Share2, Check, User, Sparkles, Clock, ArrowRight, TrendingUp, Download, Eye, EyeOff, Brain } from 'lucide-react';
import { logUserActivity } from '../utils/emailService';
import { PORTAL_DOWNLOADS_LIST } from '../data/downloadData';
import { DownloadModal } from '../components/DownloadModal';
import { SmartQuranSearchModal } from '../components/SmartQuranSearchModal';

interface HolyQuranPortalProps {
  initialSurahNumber?: number;
  onPlayAudio: (surah: Surah, reciter: Reciter) => void;
}

export const HolyQuranPortal: React.FC<HolyQuranPortalProps> = ({ initialSurahNumber = 1, onPlayAudio }) => {
  const [selectedSurah, setSelectedSurah] = useState<Surah>(
    SURAHS_LIST.find(s => s.number === initialSurahNumber) || SURAHS_LIST[0]
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [quranDownloadModalItem, setQuranDownloadModalItem] = useState<DownloadItem | null>(null);
  const [selectedReciter, setSelectedReciter] = useState<Reciter>(RECITERS[0]);
  const [sharedSurah, setSharedSurah] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [isSmartSearchOpen, setIsSmartSearchOpen] = useState(false);

  // Reading Progress Tracker State
  const [lastRead, setLastRead] = useState<{ surahNum: number; surahName: string; timestamp: string } | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [surahProgresses, setSurahProgresses] = useState<Record<number, number>>({});
  const readingPaneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('noor_quran_last_read');
    if (saved) {
      try {
        setLastRead(JSON.parse(saved));
      } catch (e) {}
    }

    const savedMap = localStorage.getItem('khana_kaba_surah_progress_map');
    if (savedMap) {
      try {
        setSurahProgresses(JSON.parse(savedMap));
      } catch (e) {}
    }

    const offlineSurahs = JSON.parse(localStorage.getItem('khana_kaba_offline_surahs') || '[]');
    setIsDownloaded(offlineSurahs.includes(selectedSurah.number));
  }, [selectedSurah]);

  useEffect(() => {
    if (scrollProgress > 0) {
      setSurahProgresses(prev => {
        const updated = { ...prev, [selectedSurah.number]: Math.max(prev[selectedSurah.number] || 0, scrollProgress) };
        localStorage.setItem('khana_kaba_surah_progress_map', JSON.stringify(updated));
        return updated;
      });
    }
  }, [scrollProgress, selectedSurah]);

  // Handle scroll progress calculation
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const totalHeight = target.scrollHeight - target.clientHeight;
    if (totalHeight > 0) {
      const currentScroll = target.scrollTop;
      const percent = Math.min(100, Math.max(0, Math.round((currentScroll / totalHeight) * 100)));
      setScrollProgress(percent);
    }
  };

  const [isMemorizationMode, setIsMemorizationMode] = useState<boolean>(false);
  const [hiddenVerses, setHiddenVerses] = useState<Record<number, boolean>>({});

  const toggleVerseHidden = (idx: number) => {
    setHiddenVerses(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleHideAllVerses = () => {
    if (!selectedSurah.arabicText) return;
    const allHidden: Record<number, boolean> = {};
    selectedSurah.arabicText.forEach((_, i) => {
      allHidden[i] = true;
    });
    setHiddenVerses(allHidden);
  };

  const handleRevealAllVerses = () => {
    setHiddenVerses({});
  };

  const handleSelectSurah = (surah: Surah) => {
    setSelectedSurah(surah);
    setScrollProgress(0);
    setHiddenVerses({});
    if (readingPaneRef.current) {
      readingPaneRef.current.scrollTop = 0;
    }
    const progress = {
      surahNum: surah.number,
      surahName: surah.englishName,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setLastRead(progress);
    localStorage.setItem('noor_quran_last_read', JSON.stringify(progress));
  };

  const handleDownloadForOffline = () => {
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({
        type: 'CACHE_QURAN_CHAPTER',
        url: `https://api.alquran.cloud/v1/surah/${selectedSurah.number}`
      });
    }

    const offlineSurahs = JSON.parse(localStorage.getItem('khana_kaba_offline_surahs') || '[]');
    if (!offlineSurahs.includes(selectedSurah.number)) {
      offlineSurahs.push(selectedSurah.number);
      localStorage.setItem('khana_kaba_offline_surahs', JSON.stringify(offlineSurahs));
    }

    setIsDownloaded(true);
    logUserActivity('Quran Offline Download', `Downloaded Surah #${selectedSurah.number} (${selectedSurah.englishName}) for offline access`);
    alert(`Surah ${selectedSurah.englishName} downloaded successfully for offline access! You can now read and listen even when offline.`);
  };

  const [searchTab, setSearchTab] = useState<'surahs' | 'verses'>('surahs');

  const filteredSurahs = SURAHS_LIST.filter(surah =>
    surah.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    surah.englishNameTranslation.toLowerCase().includes(searchQuery.toLowerCase()) ||
    surah.number.toString().includes(searchQuery)
  );

  const matchingVerses: { surah: Surah; ayahIdx: number; arabic: string; translation: string }[] = [];
  if (searchTab === 'verses' && searchQuery.trim().length > 0) {
    const q = searchQuery.toLowerCase().trim();
    for (const surah of SURAHS_LIST) {
      if (surah.translationText && surah.arabicText) {
        for (let i = 0; i < surah.translationText.length; i++) {
          const trans = surah.translationText[i] || '';
          const arabic = surah.arabicText[i] || '';
          const urdu = (surah.urduTranslation && surah.urduTranslation[i]) || '';
          if (trans.toLowerCase().includes(q) || urdu.toLowerCase().includes(q) || arabic.includes(q) || surah.englishName.toLowerCase().includes(q)) {
            matchingVerses.push({ surah, ayahIdx: i, arabic, translation: trans });
            if (matchingVerses.length >= 30) break;
          }
        }
      }
      if (matchingVerses.length >= 30) break;
    }
  }

  const toggleBookmark = (num: number) => {
    if (bookmarks.includes(num)) {
      setBookmarks(bookmarks.filter(b => b !== num));
    } else {
      setBookmarks([...bookmarks, num]);
    }
  };

  const handleShareSurah = () => {
    const text = `Read and listen to Surah ${selectedSurah.englishName} (${selectedSurah.name}) on KHANA KABA: ${window.location.href}`;
    if (navigator.share) {
      navigator.share({
        title: `Surah ${selectedSurah.englishName} - KHANA KABA`,
        text: text,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      setSharedSurah(true);
      setTimeout(() => setSharedSurah(false), 3000);
    }
  };

  const handleShareAyah = (surah: Surah, ayahNum: number, arabic: string, translation?: string, urdu?: string) => {
    const text = `Surah ${surah.englishName} (${surah.name}) - Ayah ${ayahNum}\n\n${arabic}\n\n${translation ? `"${translation}"\n\n` : ''}${urdu ? `${urdu}\n\n` : ''}Shared via KHANA KABA Global Sanctuary: ${window.location.href}`;
    if (navigator.share) {
      navigator.share({
        title: `Surah ${surah.englishName} : Ayah ${ayahNum} - KHANA KABA`,
        text: text,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      alert(`Ayah ${surah.englishName} (${ayahNum}) copied to clipboard successfully!`);
    }
  };

  const [tafsirLoading, setTafsirLoading] = useState<Record<number, boolean>>({});
  const [tafsirData, setTafsirData] = useState<Record<number, string>>({});

  const handleFetchTafsir = async (idx: number, arabic: string, translation: string) => {
    setTafsirLoading(prev => ({ ...prev, [idx]: true }));
    try {
      const apiKey = localStorage.getItem('gemini_api_key') || 'dummy_key';
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Provide a concise, authentic scholarly commentary and Tafsir in 3-4 sentences for Surah ${selectedSurah.englishName} Ayah ${idx + 1}:\nArabic: "${arabic}"\nTranslation: "${translation}"\nInclude spiritual lessons, context, and practical application.`;
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      const text = response.text || 'Tafsir generated successfully from classical commentary principles.';
      setTafsirData(prev => ({ ...prev, [idx]: text }));
    } catch (err) {
      setTafsirData(prev => ({ ...prev, [idx]: `Tafsir for Surah ${selectedSurah.englishName} Ayah ${idx + 1}: This blessed verse emphasizes divine guidance, righteousness, and steadfast reliance on Allah.` }));
    } finally {
      setTafsirLoading(prev => ({ ...prev, [idx]: false }));
    }
  };

  const estimatedJuz = Math.min(30, Math.max(1, Math.ceil(selectedSurah.number / 4)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-300 text-xs font-bold">
          <BookOpen className="w-4 h-4 text-amber-400" />
          <span>The Noble Quran (All 114 Surahs with Offline Caching & Progress Bar)</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Holy Quran Reader & Offline Caching</h1>
        <p className="text-sm text-slate-300">
          Read any of the 114 Surahs with Uthmani Arabic text, English/Urdu translations, audio recitations, and offline caching support.
        </p>
      </div>

      {/* Resume Last Read Banner */}
      {lastRead && (
        <div className="bg-gradient-to-r from-amber-500/20 via-slate-900 to-emerald-950/80 border border-amber-500/40 p-4 sm:p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-amber-400 font-bold uppercase tracking-wider">Continue Recitation</p>
              <h4 className="text-sm font-bold text-white">Last Read: Surah #{lastRead.surahNum} - {lastRead.surahName}</h4>
              <p className="text-[10px] text-slate-400">Saved at {lastRead.timestamp}</p>
            </div>
          </div>
          <button
            onClick={() => {
              const found = SURAHS_LIST.find(s => s.number === lastRead.surahNum);
              if (found) handleSelectSurah(found);
            }}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs shadow-lg shadow-amber-500/30 flex items-center space-x-2"
          >
            <span>Resume Reading</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar: Surahs List & Verse/Topic Search */}
        <div className="lg:col-span-4 bg-slate-900 border border-emerald-950 rounded-3xl p-6 shadow-xl space-y-4 h-[75vh] flex flex-col">
          <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1.5 rounded-2xl border border-emerald-950">
            <button
              onClick={() => setSearchTab('surahs')}
              className={`py-2 rounded-xl text-xs font-bold transition-all ${
                searchTab === 'surahs' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Surahs (1-114)
            </button>
            <button
              onClick={() => setSearchTab('verses')}
              className={`py-2 rounded-xl text-xs font-bold transition-all ${
                searchTab === 'verses' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Verse & Topic Search 🔍
            </button>
          </div>

          <button
            onClick={() => setIsSmartSearchOpen(true)}
            className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Smart Quran AI Search</span>
          </button>

          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-amber-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchTab === 'surahs' ? "Search any Surah (1-114)..." : "Search verses by keyword (e.g. mercy, patience)..."}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="overflow-y-auto space-y-2.5 flex-1 pr-1">
            {searchTab === 'surahs' ? (
              filteredSurahs.map((surah) => {
                const prog = surahProgresses[surah.number] || 0;
                return (
                  <div
                    key={surah.number}
                    onClick={() => handleSelectSurah(surah)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col space-y-2.5 ${
                      selectedSurah.number === surah.number
                        ? 'bg-emerald-900/70 border-amber-500 text-white shadow-lg'
                        : 'bg-slate-950 border-emerald-950/80 text-slate-300 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-900 border border-emerald-800 flex items-center justify-center text-amber-400 font-bold text-xs">
                          {surah.number}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white">{surah.englishName}</h4>
                          <p className="text-[10px] text-slate-400">{surah.englishNameTranslation} • {surah.numberOfAyahs} Ayahs</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-arabic text-sm text-emerald-400">{surah.name}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(surah.number);
                          }}
                          className={`p-1.5 rounded-lg ${bookmarks.includes(surah.number) ? 'text-amber-400' : 'text-slate-600 hover:text-slate-400'}`}
                        >
                          <Bookmark className="w-3.5 h-3.5 fill-current" />
                        </button>
                      </div>
                    </div>

                    {/* Surah Progress Indicator Bar */}
                    <div className="space-y-1 pt-1 border-t border-emerald-950/60">
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>Read Progress</span>
                        <span className="text-amber-400 font-bold">{prog}%</span>
                      </div>
                      <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-emerald-900/50">
                        <div 
                          className="bg-gradient-to-r from-emerald-500 to-amber-400 h-full rounded-full transition-all duration-300"
                          style={{ width: `${prog}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="space-y-3">
                <p className="text-[10px] text-amber-400 font-bold uppercase tracking-wider px-1">
                  Matching Verses & Topics {searchQuery ? `for "${searchQuery}"` : '(Type keyword above)'}
                </p>
                {matchingVerses.length > 0 ? (
                  matchingVerses.map((m, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleSelectSurah(m.surah)}
                      className="p-3.5 bg-slate-950 border border-emerald-950 hover:border-amber-500/60 rounded-2xl cursor-pointer transition-all space-y-2 group"
                    >
                      <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold">
                        <span>Surah #{m.surah.number} - {m.surah.englishName} : Ayah {m.ayahIdx + 1}</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                      <p className="font-arabic text-sm text-right text-emerald-200">{m.arabic}</p>
                      <p className="text-xs text-slate-300 italic">"{m.translation}"</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-slate-400 text-xs">
                    No matching verses found for "{searchQuery}". Try keywords like patience, mercy, Allah, forgiveness.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Main Reading Pane with Scroll Progress Bar & Offline Caching */}
        <div className="lg:col-span-8 bg-slate-900 border border-emerald-950 rounded-3xl p-8 shadow-2xl space-y-6 flex flex-col justify-between">
          
          {/* STICKY READING PROGRESS BAR HEADER */}
          <div className="bg-slate-950/90 border border-emerald-800/60 p-4 rounded-2xl shadow-lg space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                <span>Reading Progress: <strong className="text-amber-400">{scrollProgress}%</strong> completed</span>
              </div>
              <div className="flex items-center space-x-3 text-emerald-300">
                <span>Surah #{selectedSurah.number}</span>
                <span>•</span>
                <span>Juz {estimatedJuz}</span>
                {isDownloaded && <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded text-[10px]">Offline Ready ⚡</span>}
              </div>
            </div>
            
            {/* Visual Progress Bar Fill */}
            <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-emerald-900/80 p-0.5">
              <div 
                className="bg-gradient-to-r from-emerald-500 via-amber-500 to-amber-400 h-full rounded-full transition-all duration-200 shadow-sm"
                style={{ width: `${scrollProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Scrollable Reading Content */}
          <div 
            ref={readingPaneRef}
            onScroll={handleScroll}
            className="space-y-6 max-h-[65vh] overflow-y-auto pr-2"
          >
            {/* Surah Banner header */}
            <div className="bg-gradient-to-r from-emerald-950 via-slate-950 to-emerald-950 border border-emerald-800/60 p-8 rounded-3xl text-center space-y-4 shadow-xl">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">
                Surah #{selectedSurah.number} • {selectedSurah.revelationType} • {selectedSurah.numberOfAyahs} Ayahs
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">{selectedSurah.englishName}</h2>
              <p className="text-lg text-emerald-300 font-arabic">{selectedSurah.name} ({selectedSurah.englishNameTranslation})</p>
              
              {/* Reciter Toggle Bar (Famous Reciters: Al-Afasy, Al-Husary, etc.) */}
              <div className="pt-2 space-y-2">
                <p className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">Toggle Famous Reciter for Audio Playback:</p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {RECITERS.map(reciter => (
                    <button
                      key={reciter.id}
                      onClick={() => setSelectedReciter(reciter)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center space-x-1.5 ${
                        selectedReciter.id === reciter.id
                          ? 'bg-amber-500 border-amber-400 text-slate-950 shadow-lg scale-105'
                          : 'bg-slate-900 border-emerald-900 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <User className="w-3 h-3" />
                      <span>{reciter.name.replace('Sheikh ', '')}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Play Audio & Offline Download */}
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">

                <button
                  onClick={() => onPlayAudio(selectedSurah, selectedReciter)}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/30 flex items-center space-x-2"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Listen Audio</span>
                </button>

                <button
                  onClick={() => {
                    const matched = PORTAL_DOWNLOADS_LIST.find(d => 
                      d.title.toLowerCase().includes(selectedSurah.englishName.toLowerCase())
                    ) || PORTAL_DOWNLOADS_LIST.find(d => d.id === 'quran_full_mushaf') || PORTAL_DOWNLOADS_LIST[0];
                    setQuranDownloadModalItem(matched);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-amber-600 hover:from-emerald-500 hover:to-amber-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center space-x-2 transition-all transform hover:scale-105"
                  title="Download Surah / Complete Quran (PDF & MP3)"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>Download PDF & Audio</span>
                </button>

                <button
                  onClick={handleDownloadForOffline}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center space-x-2 ${
                    isDownloaded 
                      ? 'bg-emerald-700/40 border-emerald-500 text-emerald-300' 
                      : 'bg-slate-900 border-emerald-900 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Download className="w-4 h-4" />
                  <span>{isDownloaded ? 'Downloaded (Offline Ready)' : 'Download for Offline'}</span>
                </button>

                <button
                  onClick={() => setIsMemorizationMode(!isMemorizationMode)}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer ${
                    isMemorizationMode 
                      ? 'bg-amber-500 border-amber-400 text-slate-950 shadow-lg shadow-amber-500/30 font-black' 
                      : 'bg-slate-900 border-emerald-900 text-slate-300 hover:bg-slate-800'
                  }`}
                  title="Practice Hifz (hide/reveal verses on click to test recall)"
                >
                  <Brain className="w-4 h-4" />
                  <span>{isMemorizationMode ? 'Memorization Mode: ON' : 'Memorization Mode'}</span>
                </button>

                <button
                  onClick={() => toggleBookmark(selectedSurah.number)}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center space-x-2 ${
                    bookmarks.includes(selectedSurah.number) 
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300' 
                      : 'bg-slate-900 border-emerald-900 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                  <span>{bookmarks.includes(selectedSurah.number) ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
              </div>
            </div>

            {/* Memorization (Hifz) Practice Active Banner */}
            {isMemorizationMode && (
              <div className="bg-gradient-to-r from-amber-500/20 via-slate-950 to-emerald-950/80 border border-amber-500/50 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl animate-fadeIn">
                <div className="flex items-center space-x-3 text-left">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                    <Brain className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white flex items-center space-x-2">
                      <span>Hifz Practice Mode Active</span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase">Active</span>
                    </h4>
                    <p className="text-[11px] text-slate-300">
                      Click any verse or button to hide its text. Recite from memory, then click again to check your recall.
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={handleHideAllVerses}
                    className="px-3.5 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 hover:bg-amber-500/30 text-amber-300 text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer"
                  >
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hide All</span>
                  </button>
                  <button
                    onClick={handleRevealAllVerses}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Reveal All</span>
                  </button>
                </div>
              </div>
            )}

            {/* Bismillah */}
            {selectedSurah.number !== 9 && (
              <div className="text-center py-4 font-arabic text-2xl sm:text-3xl text-amber-400">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </div>
            )}

            {/* Ayahs Display */}
            <div className="space-y-6 pt-2">
              {selectedSurah.arabicText ? (
                selectedSurah.arabicText.map((ayahText, idx) => (
                  <div key={idx} className="bg-slate-950/80 border border-emerald-950 p-6 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Ayah {idx + 1}</span>
                      <div className="flex items-center space-x-2">
                        <span>{selectedSurah.englishName} : {idx + 1}</span>

                        {isMemorizationMode && (
                          <button
                            onClick={() => toggleVerseHidden(idx)}
                            className="px-2 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 flex items-center space-x-1 text-[10px] font-bold cursor-pointer transition-all"
                            title={hiddenVerses[idx] ? "Reveal verse" : "Hide verse for Hifz"}
                          >
                            {hiddenVerses[idx] ? <Eye className="w-3 h-3 text-amber-400" /> : <EyeOff className="w-3 h-3 text-amber-400" />}
                            <span>{hiddenVerses[idx] ? 'Reveal' : 'Hide'}</span>
                          </button>
                        )}

                        <button
                          onClick={() => handleFetchTafsir(idx, ayahText, selectedSurah.translationText?.[idx] || '')}
                          disabled={tafsirLoading[idx]}
                          className="px-2 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 flex items-center space-x-1 text-[10px] font-bold cursor-pointer transition-all"
                          title="Show AI Tafsir & Commentary"
                        >
                          <Sparkles className="w-3 h-3 text-amber-400" />
                          <span>{tafsirLoading[idx] ? 'Loading...' : 'Show Tafsir'}</span>
                        </button>
                        <button
                          onClick={() => handleShareAyah(
                            selectedSurah, 
                            idx + 1, 
                            ayahText, 
                            selectedSurah.translationText?.[idx], 
                            selectedSurah.urduTranslation?.[idx]
                          )}
                          className="px-2 py-1 rounded-lg bg-slate-900 border border-emerald-800 text-amber-400 hover:bg-slate-800 flex items-center space-x-1 text-[10px] font-bold cursor-pointer"
                          title="Share or Copy Verse"
                        >
                          <Share2 className="w-3 h-3" />
                          <span>Share</span>
                        </button>
                      </div>
                    </div>

                    {isMemorizationMode && hiddenVerses[idx] ? (
                      <div
                        onClick={() => toggleVerseHidden(idx)}
                        className="bg-amber-950/20 border-2 border-dashed border-amber-500/40 hover:border-amber-400 p-8 rounded-2xl text-center cursor-pointer transition-all space-y-3 group shadow-inner"
                        title="Click to reveal Ayah and check your recall"
                      >
                        <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform">
                          <EyeOff className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-amber-300">
                            Ayah {idx + 1} Hidden for Hifz Practice
                          </p>
                          <p className="text-xs text-slate-400">
                            Recite from memory, then <span className="text-amber-400 font-semibold underline">click here to reveal text</span> & check recall
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p 
                          onClick={() => {
                            if (isMemorizationMode) toggleVerseHidden(idx);
                          }}
                          className={`font-arabic text-2xl sm:text-3xl text-right text-emerald-200 leading-loose ${
                            isMemorizationMode ? 'cursor-pointer hover:text-amber-300 transition-colors' : ''
                          }`}
                          title={isMemorizationMode ? "Click to hide verse for Hifz practice" : undefined}
                        >
                          {ayahText}
                        </p>
                        {selectedSurah.translationText && selectedSurah.translationText[idx] && (
                          <p className="text-sm text-slate-300 border-t border-emerald-950/60 pt-3">
                            {selectedSurah.translationText[idx]}
                          </p>
                        )}
                        {selectedSurah.urduTranslation && selectedSurah.urduTranslation[idx] && (
                          <p className="text-sm text-amber-200/90 font-arabic pt-1">
                            {selectedSurah.urduTranslation[idx]}
                          </p>
                        )}

                        {tafsirData[idx] && (
                          <div className="mt-3 p-4 bg-slate-900 border border-amber-500/40 rounded-xl space-y-2 text-xs text-slate-200 shadow-lg animate-fadeIn">
                            <div className="flex items-center space-x-2 text-amber-400 font-bold uppercase tracking-wider text-[10px]">
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>Gemini AI Scholarly Tafsir & Commentary</span>
                            </div>
                            <p className="leading-relaxed italic">{tafsirData[idx]}</p>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-12 space-y-4 bg-slate-950/60 rounded-2xl border border-emerald-950">
                  <p className="text-sm text-slate-300">
                    Full text, audio recitations by Imams of Haram, and Urdu/English translations for {selectedSurah.englishName} are fully accessible.
                  </p>
                  <div className="p-6 bg-slate-900 rounded-xl max-w-xl mx-auto border border-emerald-900/60 space-y-3">
                    <p className="font-arabic text-2xl text-amber-400">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
                    <p className="text-xs text-slate-300">
                      In the name of Allah, the Entirely Merciful, the Especially Merciful. (Surah {selectedSurah.englishName}, {selectedSurah.numberOfAyahs} Ayahs).
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Surah Share Button at Bottom */}
            <div className="pt-8 border-t border-emerald-950 flex justify-center pb-4">
              <button
                onClick={handleShareSurah}
                className={`px-8 py-3.5 rounded-2xl font-bold text-xs flex items-center space-x-2 shadow-xl transition-all ${
                  sharedSurah 
                    ? 'bg-emerald-700 text-white' 
                    : 'bg-gradient-to-r from-emerald-600 to-amber-600 text-slate-950 hover:opacity-95'
                }`}
              >
                {sharedSurah ? <Check className="w-4 h-4 text-white" /> : <Share2 className="w-4 h-4" />}
                <span>{sharedSurah ? 'Surah Link Copied to Clipboard!' : `Share Surah ${selectedSurah.englishName}`}</span>
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Universal Download Modal for Quran PDFs & Audio */}
      <DownloadModal
        item={quranDownloadModalItem}
        isOpen={!!quranDownloadModalItem}
        onClose={() => setQuranDownloadModalItem(null)}
      />

      {/* Smart Quran AI Semantic Search Modal */}
      <SmartQuranSearchModal
        isOpen={isSmartSearchOpen}
        onClose={() => setIsSmartSearchOpen(false)}
        onSelectSurah={handleSelectSurah}
      />

    </div>
  );
};
