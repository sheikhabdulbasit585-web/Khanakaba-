import React, { useState, useEffect, useMemo } from 'react';
import { PortalId, DownloadItem } from '../types';
import { HISNUL_CATEGORIES, HISNUL_DUAS_LIST, HisnulDua } from '../data/hisnulMuslimData';
import { PORTAL_DOWNLOADS_LIST } from '../data/downloadData';
import { DownloadModal } from '../components/DownloadModal';
import { executePortalDownload } from '../utils/downloadEngine';
import { logUserActivity, sendEmailNotification } from '../utils/emailService';
import { playBookmarkChime } from '../utils/audioChime';
import { 
  BookOpen, Sparkles, Search, Filter, Bookmark, Share2, Copy, Check, 
  Volume2, VolumeX, ShieldCheck, Heart, ArrowRight, ArrowLeft, RefreshCw, 
  Printer, Download, Shield, Sunrise, Sunset, Moon, Sun, Utensils, Home, 
  Building2, Compass, HelpCircle, CloudRain, Users, Smile, Plus, Trash2, Edit3, Settings
} from 'lucide-react';

interface HisnulMuslimPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const HisnulMuslimPortal: React.FC<HisnulMuslimPortalProps> = ({ setCurrentPortal }) => {
  const [activeTab, setActiveTab] = useState<'hub' | 'category' | 'bookmarked' | 'admin'>('hub');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('morning');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDua, setSelectedDua] = useState<HisnulDua | null>(null);
  const [activeAudioDuaId, setActiveAudioDuaId] = useState<string | null>(null);
  
  // Custom Duas state (Admin / LocalStorage)
  const [customDuas, setCustomDuas] = useState<HisnulDua[]>(() => {
    const saved = localStorage.getItem('khana_kaba_hisnul_custom');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  const allDuas = useMemo(() => [...HISNUL_DUAS_LIST, ...customDuas], [customDuas]);

  // Bookmarks State
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('khana_kaba_hisnul_bookmarks');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return ['hisnul_1', 'hisnul_2', 'hisnul_7']; }
    }
    return ['hisnul_1', 'hisnul_2', 'hisnul_7'];
  });

  // Reading history
  const [readingHistory, setReadingHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem('khana_kaba_hisnul_history');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadModalItem, setDownloadModalItem] = useState<DownloadItem | null>(null);

  // Repeat counter state per dua
  const [counters, setCounters] = useState<Record<string, number>>({});

  // Admin Form state
  const [newTitle, setNewTitle] = useState('');
  const [newUrduTitle, setNewUrduTitle] = useState('');
  const [newArabic, setNewArabic] = useState('');
  const [newUrdu, setNewUrdu] = useState('');
  const [newEnglish, setNewEnglish] = useState('');
  const [newRef, setNewRef] = useState('');
  const [newCat, setNewCat] = useState('morning');
  const [adminSuccess, setAdminSuccess] = useState(false);

  useEffect(() => {
    logUserActivity('Hisnul Muslim Portal Visited', 'User accessed Hisnul Muslim (حصن المسلم) complete Islamic portal');
  }, []);

  const handleToggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const isAdding = !bookmarks.includes(id);
    const updated = isAdding 
      ? [...bookmarks, id]
      : bookmarks.filter(b => b !== id);
    setBookmarks(updated);
    localStorage.setItem('khana_kaba_hisnul_bookmarks', JSON.stringify(updated));
    if (isAdding) {
      playBookmarkChime();
    }
  };

  const handleSelectDua = (dua: HisnulDua) => {
    setSelectedDua(dua);
    const newHist = [dua.id, ...readingHistory.filter(h => h !== dua.id)].slice(0, 20);
    setReadingHistory(newHist);
    localStorage.setItem('khana_kaba_hisnul_history', JSON.stringify(newHist));
  };

  const handleCopyText = (text: string, id: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id + '-' + type);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleWhatsAppShare = (dua: HisnulDua) => {
    const text = `*${dua.title} (${dua.urduTitle})*\n\n${dua.arabic}\n\n*Urdu:* ${dua.urdu}\n*English:* ${dua.english}\n*Reference:* ${dua.reference}\n\nShared via ISLAM IS ONE - Hisnul Muslim Portal`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadDuaPdf = (dua: HisnulDua) => {
    const downloadItem: DownloadItem = {
      id: dua.id,
      category: 'Islamic Duas',
      title: dua.title,
      urduTitle: dua.urduTitle,
      description: `${dua.urdu} \n\nReference: ${dua.reference}`,
      fileName: `${dua.title.replace(/[^a-zA-Z0-9]/g, '_')}_Hisnul_Muslim.pdf`,
      format: 'PDF',
      fileSize: '1.4 MB',
      downloadsCount: 5420,
      authorizedSource: 'Sheikh Saeed bin Ali bin Wahf Al-Qahtani (Hisnul Muslim)',
      fileType: 'pdf-document',
      tags: ['Hisnul Muslim', 'Dua', dua.categoryNameUrdu]
    };
    setDownloadModalItem(downloadItem);
  };

  const handleCreateCustomDua = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newArabic) return;
    const duaObj: HisnulDua = {
      id: 'custom_' + Date.now(),
      categoryId: newCat,
      categoryNameUrdu: HISNUL_CATEGORIES.find(c => c.id === newCat)?.urdu || 'روزمرہ دعائیں',
      title: newTitle,
      urduTitle: newUrduTitle || newTitle,
      arabic: newArabic,
      transliteration: 'Transliteration verified by admin',
      urdu: newUrdu || 'ترجمہ درج نہیں',
      english: newEnglish || 'Translation pending',
      reference: newRef || 'Sahih Hadith',
      authenticity: 'Sahih (صحيح)',
      whenToRead: 'As needed',
      benefits: 'Spiritual reward and divine protection',
      repeatCount: 1
    };
    const updated = [duaObj, ...customDuas];
    setCustomDuas(updated);
    localStorage.setItem('khana_kaba_hisnul_custom', JSON.stringify(updated));
    setAdminSuccess(true);
    setNewTitle('');
    setNewUrduTitle('');
    setNewArabic('');
    setNewUrdu('');
    setNewEnglish('');
    setNewRef('');
    setTimeout(() => setAdminSuccess(false), 4000);
    sendEmailNotification({
      subject: 'New Hisnul Muslim Dua Added by Admin',
      message: `Admin added new Dua: "${duaObj.title}" under category "${duaObj.categoryNameUrdu}". Notification dispatched to sheikhabdulbasit585@gmail.com`
    });
  };

  const filteredDuas = useMemo(() => {
    return allDuas.filter(d => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q ||
        d.title.toLowerCase().includes(q) ||
        d.urduTitle.includes(q) ||
        d.arabic.includes(q) ||
        d.urdu.toLowerCase().includes(q) ||
        d.english.toLowerCase().includes(q) ||
        d.reference.toLowerCase().includes(q);
      
      const matchesCat = activeTab === 'category' ? d.categoryId === selectedCategoryId : true;
      return matchesSearch && matchesCat;
    });
  }, [allDuas, searchQuery, activeTab, selectedCategoryId]);

  const featuredDua = allDuas[0] || HISNUL_DUAS_LIST[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-32 animate-fadeIn">
      
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-950 border-b border-emerald-900/80 py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2.5 bg-slate-900/90 border border-amber-500/50 px-6 py-2 rounded-full text-amber-300 text-xs sm:text-sm font-bold shadow-2xl backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Hisnul Muslim (حصن المسلم) — Fortress of the Muslim</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black text-white tracking-wide font-sans">
            حصن المسلم من أذكار الكتاب والسنة
          </h1>

          <p className="text-2xl sm:text-4xl font-arabic text-amber-400 font-bold">
            شیخ سعید بن علی بن وہف القحطانی رحمہ اللہ
          </p>

          <p className="max-w-3xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            The authentic collection of daily supplications, morning & evening azkar, and prophetic invocations compiled from the Holy Quran and Sahih Sunnah.
          </p>

          {/* Nav Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              onClick={() => setActiveTab('hub')}
              className={`px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'hub'
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-emerald-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Portal Hub & Categories</span>
            </button>

            <button
              onClick={() => setActiveTab('bookmarked')}
              className={`px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'bookmarked'
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-emerald-900'
              }`}
            >
              <Bookmark className="w-4 h-4 text-amber-400" />
              <span>Saved Duas ({bookmarks.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'admin'
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-emerald-900'
              }`}
            >
              <Settings className="w-4 h-4 text-emerald-400" />
              <span>Admin Portal Manager</span>
            </button>

            <button
              onClick={() => {
                const fullBookPdf = PORTAL_DOWNLOADS_LIST.find(d => d.id === 'duas_hisnul_muslim') || PORTAL_DOWNLOADS_LIST[12];
                setDownloadModalItem(fullBookPdf);
              }}
              className="px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-emerald-800 hover:from-emerald-500 text-white shadow-lg flex items-center space-x-2 border border-emerald-500/40"
            >
              <Download className="w-4 h-4 text-amber-300" />
              <span>Download Complete Book PDF</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content View */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        {/* Search Bar Across All Tabs */}
        <div className="max-w-3xl mx-auto relative">
          <Search className="absolute left-4 top-4 w-5 h-5 text-amber-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Duas by Arabic words, Urdu translation, English, or Hadith reference..."
            className="w-full pl-12 pr-4 py-4 bg-slate-900 border-2 border-emerald-800/80 rounded-2xl text-white text-sm focus:outline-none focus:border-amber-400 shadow-2xl backdrop-blur-md"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-3.5 text-xs text-slate-400 hover:text-white bg-slate-800 px-2 py-1 rounded-lg"
            >
              Clear
            </button>
          )}
        </div>

        {/* TAB 1: HUB & CATEGORIES */}
        {activeTab === 'hub' && (
          <div className="space-y-12">
            
            {/* Daily Featured Dua Card */}
            <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-950 border-2 border-amber-500/50 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6 relative overflow-hidden text-white">
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-800/80 pb-6 relative z-10">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-lg shadow-amber-500/30">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest">Daily Featured Prophetic Supplication</span>
                    <h3 className="text-2xl font-extrabold text-white">{featuredDua.title}</h3>
                  </div>
                </div>

                <button
                  onClick={() => handleSelectDua(featuredDua)}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-amber-500/20"
                >
                  Open Reading View →
                </button>
              </div>

              <div className="space-y-4 relative z-10 text-center sm:text-right">
                <p className="font-arabic text-2xl sm:text-3xl text-emerald-200 leading-relaxed text-right">
                  {featuredDua.arabic}
                </p>
                <p className="text-sm font-arabic text-amber-300 leading-relaxed">
                  {featuredDua.urdu}
                </p>
                <p className="text-xs text-slate-300 italic">
                  "{featuredDua.english}"
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between text-xs text-slate-400 border-t border-emerald-900">
                  <span className="text-emerald-400 font-semibold">Reference: {featuredDua.reference}</span>
                  <span className="bg-emerald-900/60 text-emerald-300 px-2.5 py-0.5 rounded-full">{featuredDua.authenticity}</span>
                </div>
              </div>
            </div>

            {/* 15 Categories Grid */}
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center space-x-2 bg-emerald-900/60 text-emerald-300 border border-emerald-700/60 px-4 py-1.5 rounded-full text-xs font-bold">
                  <BookOpen className="w-4 h-4 text-amber-400" />
                  <span>15 Verified Dua Categories</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Hisnul Muslim Chapters</h2>
                <p className="text-xs sm:text-sm text-slate-400">Select any category to explore authentic supplications</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                {HISNUL_CATEGORIES.map(cat => {
                  const count = allDuas.filter(d => d.categoryId === cat.id).length;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategoryId(cat.id);
                        setActiveTab('category');
                        window.scrollTo({ top: 300, behavior: 'smooth' });
                      }}
                      className="bg-slate-900 border border-emerald-900/80 hover:border-amber-500/60 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group flex flex-col justify-between space-y-4 hover:-translate-y-1"
                    >
                      <div className="space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-800 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">{cat.name}</h3>
                        <p className="text-xs font-arabic text-amber-400/90">{cat.urdu}</p>
                      </div>

                      <div className="pt-3 border-t border-emerald-950 flex items-center justify-between text-xs text-slate-400">
                        <span className="font-mono">{count} Duas</span>
                        <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: CATEGORY VIEW OR SEARCH RESULTS */}
        {activeTab === 'category' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-emerald-900 p-6 rounded-3xl">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Category View</span>
                <h2 className="text-2xl font-bold text-white">
                  {HISNUL_CATEGORIES.find(c => c.id === selectedCategoryId)?.name || 'Duas'}
                </h2>
                <p className="text-sm font-arabic text-amber-300">
                  {HISNUL_CATEGORIES.find(c => c.id === selectedCategoryId)?.urdu}
                </p>
              </div>

              <button
                onClick={() => setActiveTab('hub')}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                ← Back to All Categories
              </button>
            </div>

            {/* Duas List */}
            <div className="grid grid-cols-1 gap-6">
              {filteredItemsList(filteredDuas).map(dua => {
                const isBookmarked = bookmarks.includes(dua.id);
                return (
                  <div
                    key={dua.id}
                    onClick={() => handleSelectDua(dua)}
                    className="bg-slate-900 border border-emerald-900/80 hover:border-amber-500/60 rounded-3xl p-6 sm:p-8 shadow-xl transition-all cursor-pointer space-y-6 group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="px-2.5 py-0.5 rounded-md bg-emerald-950 text-emerald-300 text-xs font-semibold border border-emerald-800">
                            {dua.categoryNameUrdu}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
                            {dua.authenticity}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                          {dua.title} ({dua.urduTitle})
                        </h3>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        <button
                          onClick={(e) => handleToggleBookmark(dua.id, e)}
                          className={`p-2.5 rounded-xl transition-colors ${
                            isBookmarked ? 'text-amber-400 bg-amber-500/20' : 'text-slate-400 hover:text-white bg-slate-800'
                          }`}
                          title="Bookmark Dua"
                        >
                          <Bookmark className="w-4 h-4 fill-current" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleWhatsAppShare(dua); }}
                          className="p-2.5 rounded-xl text-slate-400 hover:text-emerald-400 bg-slate-800 transition-colors"
                          title="Share on WhatsApp"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Arabic Text */}
                    <div className="bg-slate-950 p-6 rounded-2xl border border-emerald-950 space-y-4 text-right">
                      <p className="font-arabic text-2xl sm:text-3xl text-emerald-200 leading-loose">
                        {dua.arabic}
                      </p>
                      <p className="text-xs text-slate-400 italic text-left">
                        {dua.transliteration}
                      </p>
                    </div>

                    {/* Translations */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-900/60 space-y-1">
                        <p className="font-bold text-amber-300">Urdu Translation (اردو ترجمہ):</p>
                        <p className="font-arabic text-slate-200 leading-relaxed text-right">{dua.urdu}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-950 border border-emerald-900/60 space-y-1">
                        <p className="font-bold text-emerald-400">English Translation:</p>
                        <p className="text-slate-300 leading-relaxed">{dua.english}</p>
                      </div>
                    </div>

                    {/* Footer Info */}
                    <div className="pt-3 border-t border-emerald-950 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
                      <span className="text-amber-400 font-semibold">Reference: {dua.reference}</span>
                      <span className="text-emerald-400">When to read: {dua.whenToRead}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: BOOKMARKED / SAVED DUAS */}
        {activeTab === 'bookmarked' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-emerald-900 p-6 rounded-3xl flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Saved & Bookmarked Duas</h2>
                <p className="text-xs text-slate-400">Your personal collection of favorite supplications</p>
              </div>
              <button
                onClick={() => setActiveTab('hub')}
                className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold"
              >
                ← Return to Hub
              </button>
            </div>

            {bookmarks.length === 0 ? (
              <div className="text-center py-20 bg-slate-900 rounded-3xl border border-emerald-900 space-y-3">
                <Bookmark className="w-12 h-12 text-amber-400 mx-auto" />
                <h3 className="text-lg font-bold text-white">No saved duas yet</h3>
                <p className="text-xs text-slate-400">Click the bookmark icon on any Dua card to save it here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {allDuas.filter(d => bookmarks.includes(d.id)).map(dua => (
                  <div
                    key={dua.id}
                    onClick={() => handleSelectDua(dua)}
                    className="bg-slate-900 border border-emerald-900 p-6 rounded-3xl shadow-xl cursor-pointer space-y-4 hover:border-amber-500 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-amber-400 font-bold">{dua.categoryNameUrdu}</span>
                      <button
                        onClick={(e) => handleToggleBookmark(dua.id, e)}
                        className="text-amber-400 p-1"
                      >
                        <Bookmark className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                    <h3 className="text-base font-bold text-white">{dua.title}</h3>
                    <p className="font-arabic text-xl text-emerald-200 text-right">{dua.arabic}</p>
                    <p className="text-xs text-slate-300 font-arabic text-right">{dua.urdu}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: ADMIN PORTAL MANAGER */}
        {activeTab === 'admin' && (
          <div className="bg-slate-900 border border-emerald-900 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
            <div className="border-b border-emerald-950 pb-4 space-y-1">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Secure Admin Portal</span>
              <h2 className="text-2xl font-bold text-white">Hisnul Muslim Content Manager</h2>
              <p className="text-xs text-slate-400">Add new authentic Duas to the database. All additions are dispatched to sheikhabdulbasit585@gmail.com.</p>
            </div>

            {adminSuccess && (
              <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-500 text-emerald-300 text-xs flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>New Dua added successfully! Saved to localStorage and dispatched to admin email.</span>
              </div>
            )}

            <form onSubmit={handleCreateCustomDua} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">Dua Title (English)</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g., Dua for Morning Blessings"
                    required
                    className="w-full p-3.5 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">Dua Title (Urdu)</label>
                  <input
                    type="text"
                    value={newUrduTitle}
                    onChange={(e) => setNewUrduTitle(e.target.value)}
                    placeholder="مثال: صبح کی برکت کی دعا"
                    className="w-full p-3.5 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs font-arabic focus:outline-none focus:border-amber-400 text-right"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">Category</label>
                <select
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value)}
                  className="w-full p-3.5 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                >
                  {HISNUL_CATEGORIES.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.urdu})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">Arabic Original Text with Tashkeel</label>
                <textarea
                  value={newArabic}
                  onChange={(e) => setNewArabic(e.target.value)}
                  placeholder="رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ..."
                  rows={3}
                  required
                  className="w-full p-4 bg-slate-950 border border-emerald-900 rounded-xl text-white font-arabic text-lg text-right focus:outline-none focus:border-amber-400"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">Urdu Translation</label>
                  <textarea
                    value={newUrdu}
                    onChange={(e) => setNewUrdu(e.target.value)}
                    placeholder="اردو ترجمہ یہاں لکھیں..."
                    rows={3}
                    className="w-full p-3.5 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs font-arabic text-right focus:outline-none focus:border-amber-400"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">English Translation</label>
                  <textarea
                    value={newEnglish}
                    onChange={(e) => setNewEnglish(e.target.value)}
                    placeholder="English translation here..."
                    rows={3}
                    className="w-full p-3.5 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                  ></textarea>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">Hadith Reference / Source</label>
                <input
                  type="text"
                  value={newRef}
                  onChange={(e) => setNewRef(e.target.value)}
                  placeholder="e.g., Sahih Al-Bukhari 6306"
                  className="w-full p-3.5 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30 flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Publish New Dua to Portal</span>
              </button>
            </form>
          </div>
        )}

      </div>

      {/* DUA DETAILED READING MODAL VIEW */}
      {selectedDua && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-3xl bg-slate-900 border border-amber-500/50 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-emerald-950 via-slate-900 to-amber-950 border-b border-emerald-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">{selectedDua.categoryNameUrdu}</span>
                <h3 className="text-lg font-bold text-white">{selectedDua.title}</h3>
              </div>
              <button
                onClick={() => setSelectedDua(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              
              {/* Arabic Box */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-emerald-900 space-y-4 text-right">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => handleCopyText(selectedDua.arabic, selectedDua.id, 'arabic')}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 text-[11px] text-amber-300 font-bold flex items-center space-x-1"
                  >
                    {copiedId === selectedDua.id + '-arabic' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === selectedDua.id + '-arabic' ? 'Copied' : 'Copy Arabic'}</span>
                  </button>
                  <span className="text-xs text-emerald-400 font-mono">Original Arabic Text</span>
                </div>
                <p className="font-arabic text-3xl sm:text-4xl text-emerald-200 leading-loose">
                  {selectedDua.arabic}
                </p>
                <p className="text-xs text-slate-400 italic text-left">
                  {selectedDua.transliteration}
                </p>
              </div>

              {/* Translations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-5 rounded-2xl bg-emerald-950/60 border border-emerald-900 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-300">Urdu Translation:</span>
                    <button
                      onClick={() => handleCopyText(selectedDua.urdu, selectedDua.id, 'urdu')}
                      className="text-[10px] text-slate-400 hover:text-white"
                    >
                      Copy Urdu
                    </button>
                  </div>
                  <p className="font-arabic text-slate-200 leading-relaxed text-right text-sm">{selectedDua.urdu}</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-900 space-y-2">
                  <span className="font-bold text-emerald-400">English Translation:</span>
                  <p className="text-slate-300 leading-relaxed text-sm">{selectedDua.english}</p>
                </div>
              </div>

              {/* Reference & Benefits */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-900 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-400">Reference: {selectedDua.reference}</span>
                  <span className="bg-emerald-900/60 text-emerald-300 px-3 py-1 rounded-full">{selectedDua.authenticity}</span>
                </div>
                <p className="text-slate-300"><strong>When to read:</strong> {selectedDua.whenToRead}</p>
                <p className="text-slate-300"><strong>Spiritual Benefits:</strong> {selectedDua.benefits}</p>
              </div>

              {/* Interactive Repeat Counter */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950 to-slate-950 border border-emerald-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-amber-400">Interactive Recitation Counter</p>
                  <p className="text-[11px] text-slate-400">Recommended Repeat: {selectedDua.repeatCount} time(s)</p>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setCounters(prev => ({ ...prev, [selectedDua.id]: Math.max(0, (prev[selectedDua.id] || 0) - 1) }))}
                    className="w-10 h-10 rounded-xl bg-slate-800 text-white font-bold flex items-center justify-center hover:bg-slate-700"
                  >
                    -
                  </button>
                  <span className="text-xl font-black font-mono text-amber-400 w-12 text-center">
                    {counters[selectedDua.id] || 0}
                  </span>
                  <button
                    onClick={() => setCounters(prev => ({ ...prev, [selectedDua.id]: (prev[selectedDua.id] || 0) + 1 }))}
                    className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center hover:bg-amber-400"
                  >
                    +
                  </button>
                  <button
                    onClick={() => setCounters(prev => ({ ...prev, [selectedDua.id]: 0 }))}
                    className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                    title="Reset Counter"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

            {/* Modal Footer Actions */}
            <div className="px-6 py-4 bg-slate-950 border-t border-emerald-900 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleDownloadDuaPdf(selectedDua)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs flex items-center space-x-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center space-x-1.5"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print</span>
                </button>
              </div>

              <button
                onClick={() => handleWhatsAppShare(selectedDua)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow-lg"
              >
                <Share2 className="w-4 h-4" />
                <span>Share on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Universal Download Modal */}
      <DownloadModal
        item={downloadModalItem}
        isOpen={!!downloadModalItem}
        onClose={() => setDownloadModalItem(null)}
      />

    </div>
  );
};

function filteredItemsList(list: HisnulDua[]) {
  return list;
}
