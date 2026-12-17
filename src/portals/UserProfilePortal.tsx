import React, { useState } from 'react';
import { UserProfile, PortalId } from '../types';
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid 
} from 'recharts';
import { 
  User, Mail, Shield, BookOpen, Disc, Clock, Award, CheckCircle2, 
  Flame, Heart, Bookmark, Calendar, Trophy, ArrowRight, Activity, History, Compass, 
  Copy, Check, Trash2, ExternalLink, Search, Sparkles, Cloud, CloudUpload, RefreshCw
} from 'lucide-react';
import { DailyQuranGoalTracker } from '../components/DailyQuranGoalTracker';
import { AchievementsBadgeSection } from '../components/AchievementsBadgeSection';
import { HISNUL_DUAS_LIST, HisnulDua } from '../data/hisnulMuslimData';
import { db } from '../utils/firebase';
import { doc, setDoc, writeBatch } from 'firebase/firestore';

interface UserProfilePortalProps {
  user: UserProfile | null;
  onOpenAuth: () => void;
  setCurrentPortal: (portal: PortalId) => void;
  onSelectSurahForQuran?: (surahNum: number) => void;
}

export const UserProfilePortal: React.FC<UserProfilePortalProps> = ({ 
  user, onOpenAuth, setCurrentPortal, onSelectSurahForQuran 
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'saved-content' | 'saved-duas' | 'quizzes' | 'quran' | 'tasbeeh' | 'prayers'>('overview');
  const [savedDuaSearch, setSavedDuaSearch] = useState('');
  const [copiedDuaId, setCopiedDuaId] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const handleSyncToFirestore = async () => {
    if (!user) return;
    setIsSyncing(true);
    setSyncError(null);
    try {
      const batch = writeBatch(db);
      const userRef = doc(db, 'users', user.id || user.email);
      batch.set(userRef, {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        bookmarks: bookmarkedSurahsList,
        favoriteDuas: savedDuaIds,
        lastSynced: new Date().toISOString()
      }, { merge: true });

      await batch.commit();
      setSyncSuccess(true);
      setTimeout(() => setSyncSuccess(false), 4000);
    } catch (err) {
      console.error('Firestore sync error:', err);
      setSyncError('Error syncing bookmarks to Firestore. Please verify connection.');
      setTimeout(() => setSyncError(null), 4000);
    } finally {
      setIsSyncing(false);
    }
  };

  // Favorited Duas state synced with Hisnul Muslim Portal
  const [savedDuaIds, setSavedDuaIds] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('khana_kaba_hisnul_bookmarks');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { return ['hisnul_1', 'hisnul_2', 'hisnul_7', 'hisnul_15']; }
      }
    }
    return ['hisnul_1', 'hisnul_2', 'hisnul_7', 'hisnul_15'];
  });

  const savedDuas = HISNUL_DUAS_LIST.filter(dua => savedDuaIds.includes(dua.id));

  const filteredSavedDuas = savedDuas.filter(dua => {
    if (!savedDuaSearch.trim()) return true;
    const q = savedDuaSearch.toLowerCase();
    return dua.title.toLowerCase().includes(q) ||
           dua.urduTitle.toLowerCase().includes(q) ||
           dua.english.toLowerCase().includes(q) ||
           dua.categoryNameUrdu.toLowerCase().includes(q);
  });

  const handleRemoveSavedDua = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = savedDuaIds.filter(dId => dId !== id);
    setSavedDuaIds(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('khana_kaba_hisnul_bookmarks', JSON.stringify(updated));
    }
  };

  const handleCopyDua = (dua: HisnulDua, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const text = `📖 HISNUL MUSLIM DUA: ${dua.title} (${dua.urduTitle})\n\nArabic:\n${dua.arabic}\n\nTransliteration:\n${dua.transliteration}\n\nUrdu:\n${dua.urdu}\n\nEnglish:\n"${dua.english}"\n\nReference: ${dua.reference}\nBenefits: ${dua.benefits}\n\n— ISLAMIC CONTENT FEATURES Platform`;
    navigator.clipboard.writeText(text);
    setCopiedDuaId(dua.id);
    setTimeout(() => setCopiedDuaId(null), 2500);
  };

  // Generate realistic last 30 days mock data for Recharts
  const generateLast30DaysData = () => {
    const data = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      const ayahsRead = Math.floor(Math.random() * 25) + 5;
      const tasbeehCount = Math.floor(Math.random() * 300) + 100;
      const fajr = Math.random() > 0.15 ? 1 : 0;
      const dhuhr = 1;
      const asr = 1;
      const maghrib = 1;
      const isha = Math.random() > 0.1 ? 1 : 0;
      const totalPrayers = fajr + dhuhr + asr + maghrib + isha;

      data.push({
        date: dateStr,
        ayahsRead,
        tasbeehCount,
        prayersCompleted: totalPrayers,
        fajr,
        dhuhr,
        asr,
        maghrib,
        isha
      });
    }
    return data;
  };

  const chartData = generateLast30DaysData();

  const prayerPieData = [
    { name: 'Fajr', value: chartData.reduce((acc, curr) => acc + curr.fajr, 0), color: '#3b82f6' },
    { name: 'Dhuhr', value: chartData.reduce((acc, curr) => acc + curr.dhuhr, 0), color: '#10b981' },
    { name: 'Asr', value: chartData.reduce((acc, curr) => acc + curr.asr, 0), color: '#f59e0b' },
    { name: 'Maghrib', value: chartData.reduce((acc, curr) => acc + curr.maghrib, 0), color: '#ec4899' },
    { name: 'Isha', value: chartData.reduce((acc, curr) => acc + curr.isha, 0), color: '#8b5cf6' },
  ];

  // Default mock recent quiz scores if not present
  const quizScores = user?.recentQuizScores || [
    { id: 'q1', quizTitle: 'Islamic General Knowledge & Pillars', score: 14, total: 15, date: 'Today, 03:30 AM' },
    { id: 'q2', quizTitle: 'Seerat-un-Nabi ﷺ Comprehensive Quiz', score: 18, total: 20, date: 'Yesterday' },
    { id: 'q3', quizTitle: 'Holy Quran & Surah Yaseen Challenge', score: 10, total: 10, date: '3 days ago' },
    { id: 'q4', quizTitle: 'Prophets of Islam Knowledge Test', score: 12, total: 15, date: '5 days ago' }
  ];

  // Default mock bookmarked Surahs if not present
  const bookmarkedSurahsList = user?.bookmarkedSurahs || [
    { number: 36, name: 'سورة يس', englishName: 'Surah Yaseen' },
    { number: 67, name: 'سورة الملك', englishName: 'Surah Al-Mulk' },
    { number: 55, name: 'سورة الرحمن', englishName: 'Surah Ar-Rahman' },
    { number: 18, name: 'سورة الكهف', englishName: 'Surah Al-Kahf' }
  ];

  // Default mock last visited content if not present
  const lastVisitedList = user?.lastVisitedContent || [
    { portalId: 'live-kaaba' as PortalId, title: '24/7 Live Kaaba Stream (Masjid al-Haram)', timestamp: '10 minutes ago' },
    { portalId: 'qa-mcq-hub' as PortalId, title: '100+ Q&A & MCQ Knowledge Hub', timestamp: '1 hour ago' },
    { portalId: 'prayer-times' as PortalId, title: 'Prayer Times & Qibla Compass', timestamp: 'Yesterday' },
    { portalId: 'hadith' as PortalId, title: '10,000 Hadith Collection (Sahih Bukhari)', timestamp: '2 days ago' }
  ];

  if (!user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-slate-900 border border-amber-500/30 rounded-3xl p-8 text-center shadow-2xl">
          <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-amber-400">
            <User className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-amber-300 mb-3">Sign In Required</h2>
          <p className="text-slate-300 text-sm mb-6">
            Please sign in or register to access your personalized spiritual analytics dashboard, quiz performance summary, and bookmarked Quran surahs.
          </p>
          <button
            onClick={onOpenAuth}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg shadow-amber-500/20"
          >
            Sign In Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Profile & Personalized Dashboard Header */}
      <div className="relative bg-gradient-to-r from-slate-900 via-emerald-950/70 to-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center space-x-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-600 to-amber-600 p-1 shadow-lg shadow-emerald-900/50 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <span className="text-3xl font-bold text-amber-400 font-arabic">
                  {user.name.charAt(0)}
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-3">
                <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wide">{user.name}</h1>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                  {user.role}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-slate-400 text-sm mt-1">
                <Mail className="w-4 h-4 text-amber-400" />
                <span>{user.email}</span>
              </div>
              <p className="text-xs text-amber-300/80 mt-2 font-medium flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Personalized Spiritual Dashboard Active</span>
              </p>
              <div className="mt-3 flex items-center space-x-3">
                <button
                  onClick={handleSyncToFirestore}
                  disabled={isSyncing}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-amber-600 hover:from-emerald-500 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center space-x-1.5 disabled:opacity-50"
                >
                  {isSyncing ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : syncSuccess ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <CloudUpload className="w-3.5 h-3.5" />
                  )}
                  <span>{isSyncing ? 'Syncing...' : syncSuccess ? 'Synced to Firestore!' : syncError ? syncError : 'Sync to Firestore'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
            <div className="bg-slate-950/80 border border-emerald-900/60 rounded-2xl p-3.5 text-center">
              <div className="flex items-center justify-center space-x-1 text-amber-400 mb-1">
                <Flame className="w-4 h-4" />
                <span className="text-base sm:text-lg font-bold">14 Days</span>
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Streak</p>
            </div>

            <div className="bg-slate-950/80 border border-emerald-900/60 rounded-2xl p-3.5 text-center">
              <div className="flex items-center justify-center space-x-1 text-emerald-400 mb-1">
                <Trophy className="w-4 h-4" />
                <span className="text-base sm:text-lg font-bold">93%</span>
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Quiz Score</p>
            </div>

            <div className="bg-slate-950/80 border border-emerald-900/60 rounded-2xl p-3.5 text-center">
              <div className="flex items-center justify-center space-x-1 text-amber-400 mb-1">
                <Bookmark className="w-4 h-4" />
                <span className="text-base sm:text-lg font-bold">{bookmarkedSurahsList.length}</span>
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Surahs</p>
            </div>

            <div className="bg-slate-950/80 border border-rose-900/60 rounded-2xl p-3.5 text-center">
              <div className="flex items-center justify-center space-x-1 text-rose-400 mb-1">
                <Heart className="w-4 h-4" />
                <span className="text-base sm:text-lg font-bold">{savedDuas.length}</span>
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Saved Duas</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 space-x-4 overflow-x-auto scrollbar-thin">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 px-4 text-sm font-semibold flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'overview' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Dashboard Overview</span>
        </button>
        <button
          onClick={() => setActiveTab('saved-content')}
          className={`pb-3 px-4 text-sm font-semibold flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'saved-content' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Cloud className="w-4 h-4 text-emerald-400" />
          <span>Saved Content</span>
        </button>
        <button
          onClick={() => setActiveTab('saved-duas')}
          className={`pb-3 px-4 text-sm font-semibold flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'saved-duas' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Heart className="w-4 h-4 text-rose-400" />
          <span>Saved Duas ({savedDuas.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('quizzes')}
          className={`pb-3 px-4 text-sm font-semibold flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'quizzes' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Recent Quiz Performance</span>
        </button>
        <button
          onClick={() => setActiveTab('quran')}
          className={`pb-3 px-4 text-sm font-semibold flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'quran' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Bookmarked Quran & Analytics</span>
        </button>
        <button
          onClick={() => setActiveTab('tasbeeh')}
          className={`pb-3 px-4 text-sm font-semibold flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'tasbeeh' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Disc className="w-4 h-4" />
          <span>Daily Tasbeeh Counts</span>
        </button>
        <button
          onClick={() => setActiveTab('prayers')}
          className={`pb-3 px-4 text-sm font-semibold flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'prayers' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Prayer Consistency</span>
        </button>
      </div>

      {/* Tab 1: Dashboard Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Top 4 Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Quiz Performance Card */}
            <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Quiz Performance</span>
                  <Trophy className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">93% Accuracy</h3>
                <p className="text-xs text-slate-400 mb-4">Average score across recent Islamic quizzes</p>
              </div>
              <button
                onClick={() => setActiveTab('quizzes')}
                className="w-full py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold transition-colors flex items-center justify-center space-x-2 border border-amber-500/30"
              >
                <span>View Quiz History</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Bookmarked Surahs Card */}
            <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Bookmarked Surahs</span>
                  <Bookmark className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{bookmarkedSurahsList.length} Surahs Saved</h3>
                <p className="text-xs text-slate-400 mb-4">Quick access to your favorite Holy Quran chapters</p>
              </div>
              <button
                onClick={() => setActiveTab('quran')}
                className="w-full py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold transition-colors flex items-center justify-center space-x-2 border border-emerald-500/30"
              >
                <span>View Bookmarks</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Saved Duas Card */}
            <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">Saved Duas</span>
                  <Heart className="w-5 h-5 text-rose-400 fill-rose-400/30" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{savedDuas.length} Duas Saved</h3>
                <p className="text-xs text-slate-400 mb-4">Daily Hisnul Muslim supplications & azkar</p>
              </div>
              <button
                onClick={() => setActiveTab('saved-duas')}
                className="w-full py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-bold transition-colors flex items-center justify-center space-x-2 border border-rose-500/30"
              >
                <span>View Saved Duas</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Last Visited Content Card */}
            <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Recent Activity</span>
                  <History className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">Live Kaaba Stream</h3>
                <p className="text-xs text-slate-400 mb-4">Masjid al-Haram 24/7 HD live stream</p>
              </div>
              <button
                onClick={() => { setCurrentPortal('live-kaaba'); window.scrollTo(0, 0); }}
                className="w-full py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-bold transition-colors flex items-center justify-center space-x-2 border border-cyan-500/30"
              >
                <span>Resume Stream</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* User Progress & Learning Paths Section */}
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 md:p-8 shadow-2xl space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-900/60 pb-6 relative z-10">
              <div className="space-y-1">
                <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-bold border border-amber-500/40">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>Spiritual Milestones & Mastery</span>
                </div>
                <h3 className="text-2xl font-black text-white">User Progress & Learning Paths</h3>
                <p className="text-xs text-slate-400">Track your ongoing completion progress for Holy Quran reading and Hajj/Umrah mastery.</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => { setCurrentPortal('quran'); window.scrollTo(0, 0); }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all flex items-center space-x-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Open Quran</span>
                </button>
                <button
                  onClick={() => { setCurrentPortal('hajj-umrah-guide'); window.scrollTo(0, 0); }}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-md transition-all flex items-center space-x-1.5"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Hajj Guide</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
              
              {/* Path 1: Holy Quran Reading & Recitation Progress */}
              <div className="bg-slate-950/90 border border-emerald-900/80 rounded-2xl p-6 space-y-6 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white">Holy Quran Reading Path</h4>
                      <p className="text-[11px] text-slate-400">Completion across Surahs, Juz, and Ayahs</p>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                    42% Overall
                  </span>
                </div>

                <div className="space-y-4 text-xs">
                  {/* Surahs Completed */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-300">Surahs Read & Completed</span>
                      <span className="text-amber-400">48 / 114 Surahs (42%)</span>
                    </div>
                    <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                      <div className="bg-gradient-to-r from-emerald-600 to-amber-500 h-full rounded-full transition-all duration-500" style={{ width: '42%' }}></div>
                    </div>
                  </div>

                  {/* Juz Completed */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-300">Juz (Para) Completion</span>
                      <span className="text-cyan-400">12 / 30 Juz (40%)</span>
                    </div>
                    <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                      <div className="bg-gradient-to-r from-cyan-600 to-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: '40%' }}></div>
                    </div>
                  </div>

                  {/* Daily Ayah Goal */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-300">Today's Reading Goal</span>
                      <span className="text-emerald-400">20 / 25 Ayahs (80%)</span>
                    </div>
                    <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                      <div className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-full rounded-full transition-all duration-500" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800">
                  <span>Current Streak: 14 Days</span>
                  <button
                    onClick={() => { setCurrentPortal('quran'); window.scrollTo(0, 0); }}
                    className="text-amber-400 font-bold hover:underline flex items-center space-x-1"
                  >
                    <span>Continue Reading</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Path 2: Hajj & Umrah Learning Path Progress */}
              <div className="bg-slate-950/90 border border-amber-900/60 rounded-2xl p-6 space-y-6 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white">Hajj & Umrah Learning Path</h4>
                      <p className="text-[11px] text-slate-400">Step-by-step ritual mastery progress</p>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                    72% Mastered
                  </span>
                </div>

                <div className="space-y-4 text-xs">
                  {/* Ihram & Miqat */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-300">1. Ihram, Niyyah & Miqat</span>
                      <span className="text-emerald-400">Completed (100%)</span>
                    </div>
                    <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>

                  {/* Tawaf & Sa'i */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-300">2. Tawaf al-Qudum & Sa'i</span>
                      <span className="text-emerald-400">Completed (100%)</span>
                    </div>
                    <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>

                  {/* Mina & Arafat */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-300">3. Mina, Day of Arafat & Muzdalifah</span>
                      <span className="text-amber-400">In Progress (75%)</span>
                    </div>
                    <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                      <div className="bg-amber-400 h-full rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800">
                  <span>Rituals Mastered: 7 / 10 Steps</span>
                  <button
                    onClick={() => { setCurrentPortal('hajj-umrah-guide'); window.scrollTo(0, 0); }}
                    className="text-amber-400 font-bold hover:underline flex items-center space-x-1"
                  >
                    <span>Continue Hajj Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Daily Quran Reading Goal Tracker Component */}
          <DailyQuranGoalTracker />

          {/* Achievements & Badges System */}
          <AchievementsBadgeSection />

          {/* Grid: Recent Quizzes & Last Visited Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Recent Quiz Performance Section */}
            <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Recent Quiz Performance</h3>
                    <p className="text-xs text-slate-400">Your latest MCQ and test scores</p>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentPortal('qa-mcq-hub')}
                  className="text-xs text-amber-400 font-semibold hover:underline"
                >
                  Take New Quiz →
                </button>
              </div>

              <div className="space-y-3">
                {quizScores.map((quiz) => {
                  const percentage = Math.round((quiz.score / quiz.total) * 100);
                  return (
                    <div key={quiz.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">{quiz.quizTitle}</h4>
                        <p className="text-[11px] text-slate-400">{quiz.date}</p>
                      </div>
                      <div className="flex items-center space-x-3 flex-shrink-0">
                        <div className="text-right">
                          <span className="text-sm font-bold text-emerald-400">{quiz.score} / {quiz.total}</span>
                          <p className="text-[10px] text-amber-300">{percentage}% Correct</p>
                        </div>
                        <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Last Visited Content & Bookmarked Surahs */}
            <div className="space-y-8">
              {/* Bookmarked Surahs */}
              <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                      <Bookmark className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">Bookmarked Quran Surahs</h3>
                      <p className="text-xs text-slate-400">Jump directly to your favorite chapters</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {bookmarkedSurahsList.map((surah) => (
                    <div
                      key={surah.number}
                      onClick={() => {
                        if (onSelectSurahForQuran) onSelectSurahForQuran(surah.number);
                        setCurrentPortal('quran');
                      }}
                      className="bg-slate-950 p-3.5 rounded-2xl border border-emerald-900/40 hover:border-emerald-500 cursor-pointer transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold text-xs flex items-center justify-center">
                          {surah.number}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors">{surah.englishName}</p>
                          <p className="text-[10px] font-arabic text-amber-300">{surah.name}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Last Visited Content */}
              <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                    <History className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Last Visited Content</h3>
                    <p className="text-xs text-slate-400">Resume your spiritual sessions instantly</p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {lastVisitedList.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => { setCurrentPortal(item.portalId); window.scrollTo(0, 0); }}
                      className="bg-slate-950 p-3 rounded-xl border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all flex items-center justify-between text-xs group"
                    >
                      <div className="flex items-center space-x-2.5 truncate">
                        <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                        <span className="font-semibold text-white truncate group-hover:text-cyan-300 transition-colors">{item.title}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 flex-shrink-0">{item.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Tab 2: Recent Quiz Performance Detailed */}
      {activeTab === 'quizzes' && (
        <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-amber-300">Detailed Quiz Performance History</h3>
              <p className="text-xs text-slate-400 mt-1">Review all your recent Islamic quiz attempts and scores.</p>
            </div>
            <button
              onClick={() => setCurrentPortal('qa-mcq-hub')}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shadow-lg"
            >
              Start New Quiz ↗
            </button>
          </div>

          <div className="space-y-4">
            {quizScores.map((quiz, idx) => {
              const percentage = Math.round((quiz.score / quiz.total) * 100);
              return (
                <div key={quiz.id} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">Attempt #{idx + 1}</span>
                    <h4 className="text-lg font-bold text-white mt-1">{quiz.quizTitle}</h4>
                    <p className="text-xs text-slate-400">Completed on {quiz.date}</p>
                  </div>
                  <div className="flex items-center space-x-6 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="text-right">
                      <p className="text-2xl font-extrabold text-emerald-400">{quiz.score} / {quiz.total}</p>
                      <p className="text-xs text-amber-300 font-semibold">{percentage}% Accuracy Score</p>
                    </div>
                    <button
                      onClick={() => setCurrentPortal('qa-mcq-hub')}
                      className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:bg-slate-800 text-xs font-semibold"
                    >
                      Retry Quiz
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Bookmarked Quran & Analytics */}
      {activeTab === 'quran' && (
        <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
          <div>
            <h3 className="text-xl font-bold text-emerald-300">Bookmarked Quran Surahs & Reading Analytics</h3>
            <p className="text-xs text-slate-400 mt-1">Your saved chapters and daily recitation progress.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {bookmarkedSurahsList.map((surah) => (
              <div
                key={surah.number}
                onClick={() => {
                  if (onSelectSurahForQuran) onSelectSurahForQuran(surah.number);
                  setCurrentPortal('quran');
                }}
                className="bg-slate-950 p-5 rounded-2xl border border-emerald-900/60 hover:border-emerald-500 cursor-pointer transition-all flex items-center justify-between group"
              >
                <div className="flex items-center space-x-4">
                  <span className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold text-sm flex items-center justify-center">
                    {surah.number}
                  </span>
                  <div>
                    <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">{surah.englishName}</h4>
                    <p className="text-sm font-arabic text-amber-300 mt-0.5">{surah.name}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-400 group-hover:translate-x-1 transition-transform">
                  <span>Read Surah</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Daily Tasbeeh Counts */}
      {activeTab === 'tasbeeh' && (
        <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
          <div>
            <h3 className="text-xl font-bold text-emerald-300">Daily Tasbeeh Counts (Last 30 Days)</h3>
            <p className="text-xs text-slate-400 mt-1">Track your daily dhikr and remembrance counts.</p>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="tasbeehCount" fill="#10b981" radius={[6, 6, 0, 0]} name="Tasbeeh Count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Tab 5: Prayer Consistency */}
      {activeTab === 'prayers' && (
        <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
          <div>
            <h3 className="text-xl font-bold text-cyan-300">Prayer Consistency & Timeliness</h3>
            <p className="text-xs text-slate-400 mt-1">Daily prayer completion chart over the last month.</p>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                <YAxis domain={[0, 5]} ticks={[0, 1, 2, 3, 4, 5]} stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Legend />
                <Bar dataKey="fajr" stackId="a" fill="#3b82f6" name="Fajr" />
                <Bar dataKey="dhuhr" stackId="a" fill="#10b981" name="Dhuhr" />
                <Bar dataKey="asr" stackId="a" fill="#f59e0b" name="Asr" />
                <Bar dataKey="maghrib" stackId="a" fill="#ec4899" name="Maghrib" />
                <Bar dataKey="isha" stackId="a" fill="#8b5cf6" radius={[6, 6, 0, 0]} name="Isha" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Tab: Saved Content & Firestore Sync */}
      {activeTab === 'saved-content' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="bg-gradient-to-r from-slate-900 via-emerald-950/70 to-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 px-3.5 py-1.5 rounded-full text-xs font-bold border border-emerald-500/30">
                  <Cloud className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Cloud Database • Firestore Synced Records</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">Saved Content & Cloud Sync</h3>
                <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                  Manage your synchronized bookmarks, favorite Duas, and recent activity securely stored in Firebase Firestore across all your devices.
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={handleSyncToFirestore}
                  disabled={isSyncing}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl transition-all flex items-center space-x-2 disabled:opacity-50"
                >
                  {isSyncing ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : syncSuccess ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <CloudUpload className="w-4 h-4" />
                  )}
                  <span>{isSyncing ? 'Syncing to Firestore...' : syncSuccess ? 'Successfully Synced!' : 'Sync Now to Firestore'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bookmarked Surahs Section */}
            <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                    <Bookmark className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">Bookmarked Quran Surahs</h4>
                    <p className="text-xs text-slate-400">{bookmarkedSurahsList.length} chapters saved</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('quran')}
                  className="text-xs text-amber-400 font-semibold hover:underline"
                >
                  View All →
                </button>
              </div>

              <div className="space-y-3">
                {bookmarkedSurahsList.map((surah) => (
                  <div
                    key={surah.number}
                    onClick={() => {
                      if (onSelectSurahForQuran) onSelectSurahForQuran(surah.number);
                      setCurrentPortal('quran');
                    }}
                    className="bg-slate-950 p-4 rounded-2xl border border-emerald-900/40 hover:border-emerald-500 cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold text-xs flex items-center justify-center">
                        {surah.number}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">{surah.englishName}</p>
                        <p className="text-xs font-arabic text-amber-300">{surah.name}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>

            {/* Saved Duas Section */}
            <div className="bg-slate-900 border border-rose-900/60 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold">
                    <Heart className="w-5 h-5 fill-rose-400/30" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">Favorite Duas & Supplications</h4>
                    <p className="text-xs text-slate-400">{savedDuas.length} supplications favorited</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('saved-duas')}
                  className="text-xs text-rose-400 font-semibold hover:underline"
                >
                  View All →
                </button>
              </div>

              <div className="space-y-3">
                {savedDuas.slice(0, 3).map((dua) => (
                  <div
                    key={dua.id}
                    onClick={() => setActiveTab('saved-duas')}
                    className="bg-slate-950 p-4 rounded-2xl border border-rose-900/40 hover:border-rose-500 cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <div className="space-y-1 truncate pr-2">
                      <p className="text-sm font-bold text-white group-hover:text-rose-300 transition-colors truncate">{dua.title}</p>
                      <p className="text-xs font-arabic text-amber-300">{dua.urduTitle}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-rose-400 group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Saved Duas from Hisnul Muslim */}
      {activeTab === 'saved-duas' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-rose-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-2 bg-rose-500/20 text-rose-300 px-3.5 py-1.5 rounded-full text-xs font-bold border border-rose-500/30">
                  <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400/30" />
                  <span>حصن المسلم • Hisnul Muslim Collection</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">Saved Duas & Supplications</h3>
                <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                  Personal sanctuary of your favorited daily Azkar, morning & evening fortress protections, and authentic Hadith supplications.
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => { setCurrentPortal('hisnul-muslim'); window.scrollTo(0, 0); }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-900/40 transition-all flex items-center space-x-2 border border-emerald-400/30"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Browse Hisnul Muslim</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Search and Filter Bar */}
            <div className="mt-8 pt-6 border-t border-rose-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-96">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={savedDuaSearch}
                  onChange={(e) => setSavedDuaSearch(e.target.value)}
                  placeholder="Search in your saved Duas..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-700/60 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-rose-400 transition-colors"
                />
                {savedDuaSearch && (
                  <button
                    onClick={() => setSavedDuaSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <span className="font-semibold text-rose-300">{filteredSavedDuas.length}</span>
                <span>of</span>
                <span className="font-semibold text-white">{savedDuas.length} Duas displayed</span>
              </div>
            </div>
          </div>

          {/* Duas List */}
          {savedDuas.length === 0 ? (
            <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-12 text-center shadow-xl space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-white">No Saved Duas Yet</h4>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                You have not bookmarked any Duas yet. Head over to the Hisnul Muslim portal to bookmark morning azkar, evening supplications, and protection prayers.
              </p>
              <button
                onClick={() => { setCurrentPortal('hisnul-muslim'); window.scrollTo(0, 0); }}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all inline-flex items-center space-x-2"
              >
                <span>Open Hisnul Muslim Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : filteredSavedDuas.length === 0 ? (
            <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-10 text-center shadow-xl space-y-4">
              <Search className="w-10 h-10 text-slate-500 mx-auto" />
              <h4 className="text-lg font-bold text-white">No Duas match your search "{savedDuaSearch}"</h4>
              <p className="text-xs text-slate-400">Try searching for keywords like "Morning", "Bismillah", or "Protection".</p>
              <button
                onClick={() => setSavedDuaSearch('')}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold transition-colors"
              >
                Reset Search Filter
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredSavedDuas.map((dua) => (
                <div
                  key={dua.id}
                  className="bg-slate-900 border border-emerald-900/60 hover:border-emerald-500/50 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl transition-all duration-300 relative overflow-hidden group"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                    <div className="flex items-center space-x-3 flex-wrap gap-y-2">
                      <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
                        {dua.categoryNameUrdu}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-medium border border-amber-500/30">
                        Recite {dua.repeatCount}x
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">
                        {dua.authenticity}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2 self-end sm:self-auto">
                      <button
                        onClick={(e) => handleCopyDua(dua, e)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-all flex items-center space-x-1.5 border border-slate-700"
                        title="Copy Dua & Translation"
                      >
                        {copiedDuaId === dua.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400 font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={(e) => handleRemoveSavedDua(dua.id, e)}
                        className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 transition-colors"
                        title="Remove from Saved Duas"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Title */}
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                      {dua.title}
                    </h4>
                    <p className="text-sm font-arabic text-amber-400/90 mt-1">{dua.urduTitle}</p>
                  </div>

                  {/* Arabic Text Display */}
                  <div className="bg-slate-950/80 border border-emerald-900/50 rounded-2xl p-6 md:p-8 text-right shadow-inner">
                    <p className="font-arabic text-2xl sm:text-3xl text-amber-200 dark:text-amber-300 leading-loose tracking-wide font-bold">
                      {dua.arabic}
                    </p>
                  </div>

                  {/* Transliteration */}
                  <div className="bg-slate-950/40 rounded-xl p-4 border border-slate-800">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      Transliteration
                    </span>
                    <p className="text-sm text-slate-300 italic leading-relaxed">
                      "{dua.transliteration}"
                    </p>
                  </div>

                  {/* Translations: Urdu and English */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-950/40 rounded-xl p-4 border border-slate-800 text-right">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                        اردو ترجمہ
                      </span>
                      <p className="font-arabic text-base sm:text-lg text-slate-100 leading-relaxed">
                        {dua.urdu}
                      </p>
                    </div>

                    <div className="bg-slate-950/40 rounded-xl p-4 border border-slate-800">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                        English Translation
                      </span>
                      <p className="text-sm text-slate-200 leading-relaxed font-sans">
                        "{dua.english}"
                      </p>
                    </div>
                  </div>

                  {/* Reference & Benefits */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-slate-800/80 text-xs text-slate-400">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span className="font-medium text-slate-300">Reference:</span>
                      <span className="text-slate-400">{dua.reference}</span>
                    </div>

                    {dua.benefits && (
                      <div className="flex items-center space-x-2 text-amber-300/90">
                        <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <span className="line-clamp-1">{dua.benefits}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
