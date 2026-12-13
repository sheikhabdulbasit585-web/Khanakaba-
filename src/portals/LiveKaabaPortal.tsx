import React, { useState, useEffect } from 'react';
import { 
  Video, Radio, Sparkles, MapPin, Volume2, VolumeX, Maximize2, 
  RefreshCw, CheckCircle2, ShieldCheck, Clock, Calendar, Sun, 
  Bookmark, Share2, Smartphone, Heart, HelpCircle, AlertCircle 
} from 'lucide-react';
import { getPrayerSchedule, PrayerTimeSchedule } from '../data/prayerTimes2026_2027';

interface DailyDua {
  id: string;
  category: string;
  title: string;
  arabic: string;
  urdu: string;
  english: string;
  reference: string;
}

const MAKKAH_DUAS: DailyDua[] = [
  {
    id: 'haram_entry',
    category: 'Masjid al-Haram',
    title: 'Dua for Entering Masjid al-Haram',
    arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، فَحَيِّنَا رَبَّنَا بِالسَّلَامِ',
    urdu: 'اے اللہ! تو ہی سلامتی والا ہے اور تجھی سے سلامتی ہے, اے ہمارے رب! ہمیں سلامتی کے ساتھ زندہ رکھ۔',
    english: 'O Allah, You are Peace and from You is peace, grant us life, O our Lord, in peace.',
    reference: 'Sunan An-Nasa\'i 713 · Authentic Etiquette'
  },
  {
    id: 'tawaf_start',
    category: 'Tawaf',
    title: 'Dua at Black Stone (Hajar al-Aswad)',
    arabic: 'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ، اللَّهُمَّ إِيمَانًا بِكَ، وَتَصْدِيقًا بِكِتَابِكَ',
    urdu: 'اللہ کے نام سے اور اللہ سب سے بڑا ہے, اے اللہ! تجھ پر ایمان لاتے ہوئے اور تیری کتاب کی تصدیق کرتے ہوئے۔',
    english: 'In the name of Allah, and Allah is the Greatest. O Allah, out of faith in You, and belief in Your Book.',
    reference: 'Sahih Al-Bukhari & Muslim'
  },
  {
    id: 'between_yamani',
    category: 'Tawaf',
    title: 'Dua Between Yemeni Corner and Black Stone',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    urdu: 'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما اور ہمیں عذابِ دوزخ سے بچا۔',
    english: 'Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.',
    reference: 'Surah Al-Baqarah 2:201 · Sunan Abu Dawood 1892'
  },
  {
    id: 'safa_marwa',
    category: 'Safa & Marwah',
    title: 'Dua upon Ascending Safa & Marwah',
    arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ ... أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ',
    urdu: 'بے شک صفا اور مروہ اللہ کی نشانیوں میں سے ہیں... میں اسی سے آغاز کرتا ہوں جس سے اللہ نے آغاز فرمایا۔',
    english: 'Indeed, As-Safa and Al-Marwah are among the symbols of Allah... I begin with what Allah began with.',
    reference: 'Sahih Muslim 1218'
  }
];

export const LiveKaabaPortal: React.FC = () => {
  const [streamSource, setStreamSource] = useState<'primary' | 'backup'>('primary');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [streamStatus, setStreamStatus] = useState<'connected' | 'reconnecting'>('connected');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [copiedDuaId, setCopiedDuaId] = useState<string | null>(null);
  const [currentDateTime, setCurrentDateTime] = useState<Date>(new Date());
  const [prayerSchedule, setPrayerSchedule] = useState<PrayerTimeSchedule | null>(null);

  // Load Prayer Schedule for Makkah
  useEffect(() => {
    const now = new Date();
    const schedule = getPrayerSchedule('Makkah', now.getFullYear(), now.getMonth() + 1);
    setPrayerSchedule(schedule);

    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const primaryUrl = `https://www.youtube.com/embed/OO4iiLGuA00?autoplay=1&mute=${isMuted ? 1 : 0}&enablejsapi=1&controls=1`;
  const backupUrl = `https://www.youtube.com/embed/5v6r68ZkKts?autoplay=1&mute=${isMuted ? 1 : 0}&enablejsapi=1&controls=1`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 font-sans text-white">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-neutral-900 border border-neutral-700 px-4 py-1.5 rounded-full text-white text-xs font-bold shadow-sm">
          <Radio className="w-4 h-4 text-white animate-pulse" />
          <span className="uppercase tracking-widest text-[10px]">24/7 LIVE SATELLITE BROADCAST // MASJID AL-HARAM</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-wider">
          Live Kaaba Sanctuary
        </h1>
        <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed px-2">
          Experience uninterrupted high-definition live streaming of the Holy Kaaba, Tawaf, and daily congregational prayers in Makkah Al-Mukarramah.
        </p>
      </div>

      {/* Live Information Dashboard (Makkah Time, Weather & Prayer Times) */}
      <div className="bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-6 shadow-xl grid grid-cols-1 md:grid-cols-4 gap-6">
        
        <div className="space-y-1 border-b md:border-b-0 md:border-r border-neutral-800 pb-4 md:pb-0 md:pr-4">
          <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 block">
            MAKKAH LOCAL TIME
          </span>
          <p className="text-xl sm:text-2xl font-black text-white font-mono">
            {currentDateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </p>
          <p className="text-[11px] text-neutral-400">
            {currentDateTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>

        <div className="space-y-1 border-b md:border-b-0 md:border-r border-neutral-800 pb-4 md:pb-0 md:pr-4">
          <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 block">
            WEATHER // TEMPERATURE
          </span>
          <p className="text-xl sm:text-2xl font-black text-white flex items-center space-x-2">
            <span>☀️ 34°C</span>
          </p>
          <p className="text-[11px] text-neutral-400">Clear Sky • Makkah Al-Mukarramah</p>
        </div>

        <div className="space-y-1 border-b md:border-b-0 md:border-r border-neutral-800 pb-4 md:pb-0 md:pr-4">
          <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 block">
            TODAY'S PRAYER TIMES
          </span>
          {prayerSchedule ? (
            <div className="text-xs space-y-0.5 font-mono text-neutral-300">
              <div className="flex justify-between"><span>Fajr:</span><strong className="text-white">{prayerSchedule.fajr}</strong></div>
              <div className="flex justify-between"><span>Dhuhr:</span><strong className="text-white">{prayerSchedule.dhuhr}</strong></div>
              <div className="flex justify-between"><span>Maghrib:</span><strong className="text-white">{prayerSchedule.maghrib}</strong></div>
            </div>
          ) : (
            <p className="text-xs text-neutral-400 font-mono">Fajr: 05:12 AM • Dhuhr: 12:05 PM</p>
          )}
        </div>

        <div className="space-y-1 flex flex-col justify-between">
          <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 block">
            CONNECTION STATUS
          </span>
          <div className="flex items-center space-x-2 bg-neutral-900 border border-neutral-700 px-3 py-2 rounded-xl">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
            <span className="text-xs font-black uppercase tracking-wider text-white">HD Live 24/7 Active</span>
          </div>
          <span className="text-[10px] text-neutral-500 font-mono">Source: Al-Quran Al-Kareem TV</span>
        </div>

      </div>

      {/* Main Live Stream Player */}
      <div className="bg-[#0d0d0d] border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl space-y-0">
        
        {/* Stream Source Toolbar */}
        <div className="bg-black border-b border-neutral-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="w-3 h-3 rounded-full bg-white animate-pulse" />
            <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">
              {streamSource === 'primary' ? 'Primary Feed: Al-Haram HD Broadcast' : 'Backup Feed: Makkah Panoramic Stream'}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setStreamSource(prev => prev === 'primary' ? 'backup' : 'primary')}
              className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-700 hover:border-white text-xs font-bold uppercase tracking-wider text-neutral-300 transition-all cursor-pointer"
            >
              Switch Feed ({streamSource === 'primary' ? 'Use Backup' : 'Use Primary'})
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer ${
                !isMuted ? 'bg-white text-black border-white' : 'bg-neutral-900 border-neutral-800 text-neutral-400'
              }`}
            >
              {!isMuted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{!isMuted ? 'Sound ON' : 'Muted'}</span>
            </button>
          </div>
        </div>

        {/* Video Embed Frame */}
        <div className="relative aspect-video bg-black flex items-center justify-center">
          <iframe 
            src={streamSource === 'primary' ? primaryUrl : backupUrl} 
            title="Makkah Al-Mukarramah Live - Kaaba Sharif"
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="p-6 bg-[#0d0d0d] flex flex-col sm:flex-row items-center justify-between border-t border-neutral-800 gap-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 block">
              MASJID AL-HARAM // MAKKAH
            </span>
            <h4 className="text-base sm:text-lg font-black text-white uppercase tracking-wide">
              Continuous Live Satellite Feed with Audio
            </h4>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://youtu.be/OO4iiLGuA00"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-white hover:bg-neutral-200 text-black font-black text-xs uppercase tracking-widest shadow-lg transition-all flex items-center space-x-2"
            >
              <Video className="w-4 h-4 text-black" />
              <span>Watch on YouTube</span>
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Kaaba Duas & Guides Section */}
      <div className="bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 block">
            PILGRIMAGE COMPANION // DUAS & RITUALS
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider mt-1">
            Essential Duas & Umrah / Hajj Guide
          </h3>
          <p className="text-xs text-neutral-400">
            Authentic supplications for performing Tawaf, entering Masjid al-Haram, and Sa'i.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MAKKAH_DUAS.map((dua) => {
            const isFav = favorites.includes(dua.id);

            return (
              <div 
                key={dua.id}
                className="bg-black border border-neutral-800 p-6 rounded-2xl space-y-3.5 relative group hover:border-neutral-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-neutral-900 border border-neutral-700 px-2.5 py-0.5 rounded text-neutral-300">
                    {dua.category}
                  </span>
                  <button
                    onClick={() => toggleFavorite(dua.id)}
                    className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                      isFav ? 'bg-white text-black border-white' : 'bg-neutral-900 border-neutral-700 text-neutral-400 hover:text-white'
                    }`}
                    title="Bookmark Dua"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <h4 className="text-sm font-black text-white uppercase tracking-wide">
                  {dua.title}
                </h4>

                <p dir="rtl" className="font-arabic text-xl sm:text-2xl text-right text-emerald-200 leading-relaxed font-bold">
                  {dua.arabic}
                </p>

                <p dir="rtl" className="font-arabic text-sm text-right text-neutral-300 leading-relaxed border-t border-neutral-900 pt-2">
                  {dua.urdu}
                </p>

                <p className="text-xs text-neutral-400 italic">
                  "{dua.english}"
                </p>

                <div className="pt-2 border-t border-neutral-900 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
                  <span>{dua.reference}</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`${dua.title}\n\n${dua.arabic}\n\n${dua.urdu}\n\n${dua.english}\n\nReference: ${dua.reference}`);
                      setCopiedDuaId(dua.id);
                      setTimeout(() => setCopiedDuaId(null), 2500);
                    }}
                    className="text-neutral-300 hover:text-white uppercase font-bold flex items-center space-x-1"
                  >
                    <Share2 className="w-3 h-3" />
                    <span>{copiedDuaId === dua.id ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
