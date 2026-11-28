import React, { useState, useEffect, useRef } from 'react';
import { PortalId } from '../types';
import { 
  Clock, Moon, Sun, Sparkles, Volume2, VolumeX, Play, Pause, 
  RotateCcw, Copy, Check, Share2, Compass, ChevronDown, ChevronUp, 
  Heart, ShieldCheck, BookOpen, Smartphone, ExternalLink, Radio, Disc
} from 'lucide-react';

interface BottomSpiritualFeaturesProps {
  setCurrentPortal: (portal: PortalId) => void;
}

interface QuickDua {
  id: string;
  category: 'protection' | 'forgiveness' | 'shifa' | 'barakah';
  title: string;
  urduTitle: string;
  arabic: string;
  urdu: string;
  english: string;
  reference: string;
  audioUrl: string;
}

const QUICK_DUAS: QuickDua[] = [
  {
    id: 'ayatul-kursi',
    category: 'protection',
    title: 'Ayat-ul-Kursi (The Throne Verse)',
    urduTitle: 'آیت الکرسی — اعظم آیات قرآن',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ',
    urdu: 'اللہ ہی وہ ہستی ہے جس کے سوا کوئی معبود نہیں، وہ زندہ ہے سب کا تھامنے والا۔ نہ اسے اونگھ آتی ہے نہ نیند۔',
    english: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep.',
    reference: 'Surah Al-Baqarah 2:255 · Greatest protection against evil',
    audioUrl: 'https://everyayah.com/data/Alafasy_128kbps/002255.mp3'
  },
  {
    id: 'istighfar-sayyid',
    category: 'forgiveness',
    title: 'Sayyid al-Istighfar (Chief of Repentance)',
    urduTitle: 'سید الاستغفار — توبہ و مغفرت کی عظیم دعا',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ',
    urdu: 'اے اللہ! تو ہی میرا رب ہے، تیرے سوا کوئی معبود نہیں۔ تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں اور تیرے عہد پر قائم ہوں۔',
    english: 'O Allah, You are my Lord, none has the right to be worshipped but You. You created me and I am Your servant.',
    reference: 'Sahih al-Bukhari 6306 · Whoever recites with certainty enters Jannah',
    audioUrl: 'https://everyayah.com/data/Alafasy_128kbps/112001.mp3'
  },
  {
    id: 'dua-shifa',
    category: 'shifa',
    title: 'Prophetic Dua for Healing & Shifa',
    urduTitle: 'بیماری و درد سے شفاء کی مسنون دعا',
    arabic: 'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
    urdu: 'اے لوگوں کے رب! تکلیف کو دور فرما دے اور شفاء عطا فرما، تو ہی شفاء دینے والا ہے۔ تیری شفاء کے سوا کوئی شفاء نہیں۔',
    english: 'O Allah, Lord of mankind, remove the hardship and heal him, for You are the Healer. There is no healing except Your healing.',
    reference: 'Sahih al-Bukhari 5743, Sahih Muslim 2191',
    audioUrl: 'https://everyayah.com/data/Alafasy_128kbps/113001.mp3'
  },
  {
    id: 'dua-rizq',
    category: 'barakah',
    title: 'Dua for Beneficial Knowledge & Halal Rizq',
    urduTitle: 'علم نافع اور حلال و کشادہ رزق کی دعا',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    urdu: 'اے اللہ! میں تجھ سے نفع بخش علم، پاکیزہ حلال رزق اور قبول ہونے والے عمل کا سوال کرتا ہوں۔',
    english: 'O Allah, I ask You for knowledge that is of benefit, a good and lawful provision, and deeds that are accepted.',
    reference: 'Sunan Ibn Majah 925 · Recited every morning after Fajr',
    audioUrl: 'https://everyayah.com/data/Alafasy_128kbps/114001.mp3'
  }
];

const RADIO_TRACKS = [
  { id: 'fatiha', title: 'Surah Al-Fatiha', reciter: 'Sheikh Abdul Rahman Al-Sudais', url: 'https://download.quranicaudio.com/quran/abdul_rahman_al_sudais/001.mp3', duration: '0:50' },
  { id: 'yasin', title: 'Surah Yasin (Heart of Quran)', reciter: 'Sheikh Abdul Rahman Al-Sudais', url: 'https://download.quranicaudio.com/quran/abdul_rahman_al_sudais/036.mp3', duration: '14:20' },
  { id: 'rahman', title: 'Surah Ar-Rahman', reciter: 'Sheikh Abdul Rahman Al-Sudais', url: 'https://download.quranicaudio.com/quran/abdul_rahman_al_sudais/055.mp3', duration: '09:45' },
  { id: 'mulk', title: 'Surah Al-Mulk (Protection)', reciter: 'Sheikh Mishary Rashid Al-Afasy', url: 'https://server8.mp3quran.net/afs/067.mp3', duration: '07:10' },
  { id: 'adhan-makkah', title: 'Makkah Haram Fajr Adhan', reciter: 'Muaddhin of Masjid al-Haram', url: 'https://cdn.islamic.network/prayer-times/audio/adhan/makkah.mp3', duration: '03:40' }
];

const FAQ_ITEMS = [
  {
    q: 'How to calculate accurate Zakat on Gold, Silver and Cash?',
    urduQ: 'سونے، چاندی اور نقد رقم پر زکوٰۃ کا صحیح طریقہ کیا ہے؟',
    a: 'Zakat is obligatory at 2.5% on wealth exceeding the Nisab threshold (87.48 grams of gold or 612.36 grams of silver) held continuously for one lunar year. You can use our dedicated Zakat Calculator portal to calculate exact modern values in Gold, Silver, Cash and Investments.',
    portalLink: 'zakat' as PortalId
  },
  {
    q: 'What are the times when Salah (Prayer) is prohibited / Makruh?',
    urduQ: 'کن اوقات میں نماز پڑھنا مکروہ یا ممنوع ہے؟',
    a: 'There are three strictly prohibited times: (1) Exactly during sunrise until the sun has risen above the horizon (about 15-20 min); (2) Exactly at solar noon when the sun is at its zenith until it moves westward; (3) When the sun turns pale yellow until sunset.',
    portalLink: 'prayer-times' as PortalId
  },
  {
    q: 'What are the 8 eligible categories of Zakat recipients (Masarif)?',
    urduQ: 'قرآن مجید کے مطابق زکوٰۃ کے 8 مستحقین (مصارف) کون ہیں؟',
    a: 'According to Surah At-Tawbah (9:60), the 8 Masarif are: (1) The Poor (Al-Fuqara); (2) The Needy (Al-Masakin); (3) Zakat Administrators; (4) Those whose hearts are to be reconciled; (5) Freeing captives; (6) Those burdened with debt; (7) In the Cause of Allah; (8) The stranded traveler.',
    portalLink: 'zakat' as PortalId
  },
  {
    q: 'How to practice Hifz with the Holy Quran Memorization Mode?',
    urduQ: 'قرآن پورٹل کے حفظ موڈ سے یاد دہانی کیسے کریں؟',
    a: 'Open the Holy Quran portal, toggle "Memorization Mode (حفظ موڈ)" at the top right. Verses are hidden behind a touch shield. Recite from your memory, then tap the verse to reveal the Arabic text and check your accuracy instantly.',
    portalLink: 'quran' as PortalId
  }
];

export const BottomSpiritualFeatures: React.FC<BottomSpiritualFeaturesProps> = ({ setCurrentPortal }) => {
  // Makkah Real-time Clock State
  const [makkahTime, setMakkahTime] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Dua Category Selector
  const [selectedDuaCat, setSelectedDuaCat] = useState<'protection' | 'forgiveness' | 'shifa' | 'barakah'>('protection');
  const [activeDuaAudio, setActiveDuaAudio] = useState<string | null>(null);
  const duaAudioRef = useRef<HTMLAudioElement | null>(null);

  // Tilawat Radio State
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlayingRadio, setIsPlayingRadio] = useState(false);
  const [radioSpeed, setRadioSpeed] = useState<number>(1);
  const [radioMuted, setRadioMuted] = useState(false);
  const radioAudioRef = useRef<HTMLAudioElement | null>(null);

  // Bottom Tasbeeh Counter State
  const [tasbeehTarget, setTasbeehTarget] = useState<number>(33);
  const [tasbeehPhrase, setTasbeehPhrase] = useState<string>('سُبْحَانَ اللَّهِ');
  const [tasbeehCount, setTasbeehCount] = useState<number>(0);
  const [completedMessage, setCompletedMessage] = useState(false);

  // FAQ Accordion State
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // Update Makkah Time every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Makkah is UTC+3
      const makkahFormatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Riyadh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
      setMakkahTime(makkahFormatter.format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle Radio Audio
  const handleToggleRadio = () => {
    if (!radioAudioRef.current) return;
    if (isPlayingRadio) {
      radioAudioRef.current.pause();
      setIsPlayingRadio(false);
    } else {
      radioAudioRef.current.play().catch(() => {});
      setIsPlayingRadio(true);
    }
  };

  const handleNextTrack = () => {
    const next = (currentTrackIndex + 1) % RADIO_TRACKS.length;
    setCurrentTrackIndex(next);
    setIsPlayingRadio(true);
  };

  const handlePrevTrack = () => {
    const prev = (currentTrackIndex - 1 + RADIO_TRACKS.length) % RADIO_TRACKS.length;
    setCurrentTrackIndex(prev);
    setIsPlayingRadio(true);
  };

  const handleSpeedChange = () => {
    const speeds = [0.75, 1, 1.25, 1.5];
    const nextIdx = (speeds.indexOf(radioSpeed) + 1) % speeds.length;
    const nextSpeed = speeds[nextIdx];
    setRadioSpeed(nextSpeed);
    if (radioAudioRef.current) {
      radioAudioRef.current.playbackRate = nextSpeed;
    }
  };

  // Dua Audio Player
  const handlePlayDuaAudio = (url: string) => {
    if (activeDuaAudio === url) {
      if (duaAudioRef.current) {
        duaAudioRef.current.pause();
      }
      setActiveDuaAudio(null);
    } else {
      setActiveDuaAudio(url);
      if (duaAudioRef.current) {
        duaAudioRef.current.src = url;
        duaAudioRef.current.play().catch(() => {});
      }
    }
  };

  // Copy Dua Text
  const handleCopyDua = (dua: QuickDua) => {
    const text = `${dua.title} (${dua.urduTitle})\n\n${dua.arabic}\n\nUrdu: ${dua.urdu}\n\nEnglish: ${dua.english}\n\nReference: ${dua.reference}\n\nShared via Khana Kaba Global Platform: https://median.co/share/zpaqenn#apk`;
    navigator.clipboard.writeText(text);
    setCopiedId(dua.id);
    setTimeout(() => setCopiedId(null), 3000);
  };

  // Handle Tasbeeh Click
  const handleTasbeehClick = () => {
    const next = tasbeehCount + 1;
    setTasbeehCount(next);
    if (next === tasbeehTarget) {
      setCompletedMessage(true);
      setTimeout(() => setCompletedMessage(false), 4000);
    }
  };

  const handleResetTasbeeh = () => {
    setTasbeehCount(0);
    setCompletedMessage(false);
  };

  const currentDua = QUICK_DUAS.find(d => d.category === selectedDuaCat) || QUICK_DUAS[0];

  return (
    <div className="w-full space-y-8 font-sans">
      
      {/* Hidden Audio Elements */}
      <audio 
        ref={radioAudioRef} 
        src={RADIO_TRACKS[currentTrackIndex].url}
        onEnded={handleNextTrack}
      />
      <audio 
        ref={duaAudioRef} 
        onEnded={() => setActiveDuaAudio(null)}
      />

      {/* ==================================================================== */}
      {/* FEATURE 1: REAL-TIME SANCTUARY CLOCKS & HIJRI RIBBON                 */}
      {/* ==================================================================== */}
      <div className="bg-[#121212] border border-neutral-800 border-l-4 border-l-red-600 rounded-md p-5 shadow-lg flex flex-col md:flex-row items-center justify-between gap-5 text-white">
        
        {/* Left: Hijri Date & Lunar Status */}
        <div className="flex items-center space-x-3.5 w-full md:w-auto">
          <div className="w-11 h-11 rounded-md bg-red-600/20 border border-red-600/40 flex items-center justify-center text-red-500 shrink-0">
            <Moon className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-red-500">
                LIVE ISLAMIC HIJRI CALENDAR
              </span>
              <span className="text-[9px] px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 font-bold uppercase tracking-wider">
                1448 AH
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-black text-white uppercase tracking-wider">
              19 Jumada al-Ula 1448 AH
            </h4>
            <p className="text-xs text-neutral-400 font-arabic">
              ١٩ جمادى الأولى ١٤٤٨ هـ — مكة المكرمة
            </p>
          </div>
        </div>

        {/* Center: Live Sanctuary Time */}
        <div className="flex items-center space-x-6 text-center border-y md:border-y-0 md:border-x border-neutral-800 py-3 md:py-0 px-0 md:px-6 w-full md:w-auto justify-center">
          <div>
            <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest block">
              MAKKAH AL-MUKARRAMAH (UTC+3)
            </span>
            <span className="text-lg sm:text-xl font-mono font-black text-red-500 tracking-wider">
              {makkahTime || '12:00:00 PM'}
            </span>
            <span className="text-[9px] text-emerald-400 font-bold block uppercase tracking-wider">
              ● Masjid al-Haram Live
            </span>
          </div>
        </div>

        {/* Right: Quick Action Buttons to Sanctuaries */}
        <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
          <button
            onClick={() => { setCurrentPortal('live-kaaba'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-3.5 py-2 rounded bg-neutral-900 border border-neutral-700 hover:border-red-600 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer"
          >
            <Radio className="w-3 h-3 text-red-500 animate-pulse" />
            <span>Live Kaaba</span>
          </button>
          <button
            onClick={() => { setCurrentPortal('live-madinah'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-3.5 py-2 rounded bg-neutral-900 border border-neutral-700 hover:border-red-600 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer"
          >
            <Radio className="w-3 h-3 text-red-500 animate-pulse" />
            <span>Live Madinah</span>
          </button>
          <button
            onClick={() => { setCurrentPortal('prayer-times'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-3.5 py-2 rounded bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer shadow-md"
          >
            <Clock className="w-3 h-3" />
            <span>Prayer Timetable</span>
          </button>
        </div>

      </div>

      {/* ==================================================================== */}
      {/* FEATURE 2: AMBIENT TILAWAT RADIO PLAYER IN WEBSITE BOTTOM            */}
      {/* ==================================================================== */}
      <div className="bg-[#121212] border border-neutral-800 border-t-4 border-t-red-600 rounded-md p-6 sm:p-7 shadow-xl text-white space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-neutral-800 pb-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-red-500">
                WEBSITE BOTTOM AUDIO // TILAWAT RADIO VAULT
              </span>
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
            </div>
            <h3 className="text-base sm:text-lg font-black uppercase tracking-wider text-white">
              Continuous Quran Tilawat & Adhan Stream
            </h3>
            <p className="text-xs text-neutral-400">
              Listen to soulful recitations by Imam-e-Haram Sheikh Abdul Rahman Al-Sudais & World Imams while browsing.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={handleSpeedChange}
              className="px-2.5 py-1.5 rounded bg-neutral-900 border border-neutral-700 text-neutral-300 hover:text-white text-[11px] font-mono font-bold cursor-pointer"
              title="Change Playback Speed"
            >
              {radioSpeed}x
            </button>
            <button
              onClick={() => {
                if (radioAudioRef.current) {
                  radioAudioRef.current.muted = !radioMuted;
                  setRadioMuted(!radioMuted);
                }
              }}
              className="p-2 rounded bg-neutral-900 border border-neutral-700 text-neutral-300 hover:text-white cursor-pointer"
              title={radioMuted ? 'Unmute' : 'Mute'}
            >
              {radioMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => { setCurrentPortal('tilawat'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-3.5 py-1.5 rounded bg-neutral-900 border border-neutral-700 hover:border-red-600 text-neutral-200 text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Open Vault
            </button>
          </div>
        </div>

        {/* Player Controls Ribbon */}
        <div className="bg-[#181818] border border-neutral-800 rounded-md p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Active Track Info */}
          <div className="flex items-center space-x-3.5 w-full md:w-auto">
            <button
              onClick={handleToggleRadio}
              className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shrink-0 shadow-lg cursor-pointer transition-transform transform active:scale-95"
            >
              {isPlayingRadio ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>
            <div className="text-left">
              <span className="text-xs font-black text-white uppercase tracking-wider block">
                {RADIO_TRACKS[currentTrackIndex].title}
              </span>
              <span className="text-[11px] text-red-400 font-medium block">
                {RADIO_TRACKS[currentTrackIndex].reciter}
              </span>
              <span className="text-[10px] text-neutral-500 font-mono">
                Duration: {RADIO_TRACKS[currentTrackIndex].duration} • Studio High-Fidelity
              </span>
            </div>
          </div>

          {/* Track Navigator Buttons */}
          <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
            <button
              onClick={handlePrevTrack}
              className="px-3 py-1.5 rounded bg-neutral-900 border border-neutral-700 hover:border-red-600 text-xs font-black uppercase tracking-wider text-neutral-300 hover:text-white cursor-pointer"
            >
              ← Previous
            </button>
            <span className="text-xs font-mono text-neutral-500 px-1">
              {currentTrackIndex + 1} / {RADIO_TRACKS.length}
            </span>
            <button
              onClick={handleNextTrack}
              className="px-3 py-1.5 rounded bg-neutral-900 border border-neutral-700 hover:border-red-600 text-xs font-black uppercase tracking-wider text-neutral-300 hover:text-white cursor-pointer"
            >
              Next Track →
            </button>
          </div>

        </div>
      </div>

      {/* ==================================================================== */}
      {/* FEATURE 3: PROPHETIC DUAS & AZKAR QUICK VAULT                        */}
      {/* ==================================================================== */}
      <div className="bg-[#121212] border border-neutral-800 rounded-md p-6 sm:p-8 shadow-xl text-white space-y-6">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-800 pb-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-red-500">
                DAILY PROPHETIC AZKAR // INSTANT SPIRITUAL DUAS
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>
            <h3 className="text-base sm:text-lg font-black uppercase tracking-wider text-white">
              Authentic Duas with Arabic, Urdu, English & Audio
            </h3>
            <p className="text-xs text-neutral-400">
              Selected supplications for protection, healing, forgiveness, and provision from Sahih Hadiths.
            </p>
          </div>

          {/* Dua Category Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'protection' as const, label: '🛡️ Protection' },
              { id: 'forgiveness' as const, label: '🤲 Istighfar' },
              { id: 'shifa' as const, label: '🌿 Shifa' },
              { id: 'barakah' as const, label: '🌟 Rizq' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedDuaCat(tab.id)}
                className={`px-3 py-1.5 rounded text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  selectedDuaCat === tab.id
                    ? 'bg-red-600 text-white shadow-md'
                    : 'bg-neutral-900 border border-neutral-700 text-neutral-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Dua Display Card */}
        <div className="bg-[#181818] border border-neutral-800 border-l-4 border-l-red-600 rounded-md p-6 space-y-4">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-neutral-800 pb-3">
            <div>
              <h4 className="text-sm sm:text-base font-black text-white uppercase tracking-wider">
                {currentDua.title}
              </h4>
              <p className="text-xs font-arabic text-red-400 font-bold">
                {currentDua.urduTitle}
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => handlePlayDuaAudio(currentDua.audioUrl)}
                className="px-3 py-1.5 rounded bg-neutral-900 border border-neutral-700 hover:border-red-600 text-xs font-bold text-neutral-200 flex items-center space-x-1.5 cursor-pointer"
              >
                {activeDuaAudio === currentDua.audioUrl ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-red-500" />
                    <span>Pause Audio</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-red-500" />
                    <span>Listen Tilawat</span>
                  </>
                )}
              </button>

              <button
                onClick={() => handleCopyDua(currentDua)}
                className="px-3 py-1.5 rounded bg-neutral-900 border border-neutral-700 hover:border-red-600 text-xs font-bold text-neutral-200 flex items-center space-x-1.5 cursor-pointer"
                title="Copy Full Dua with Urdu & English"
              >
                {copiedId === currentDua.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Copy Dua</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Arabic Text */}
          <p className="text-xl sm:text-2xl font-arabic text-right leading-loose text-amber-200 font-bold selection:bg-red-600 pt-2">
            {currentDua.arabic}
          </p>

          {/* Urdu Translation */}
          <div className="bg-[#141414] border border-neutral-800 p-3.5 rounded">
            <span className="text-[10px] font-black uppercase tracking-widest text-red-500 block mb-1">
              اردو ترجمہ:
            </span>
            <p className="text-xs sm:text-sm font-arabic text-right text-neutral-200 leading-relaxed font-semibold">
              {currentDua.urdu}
            </p>
          </div>

          {/* English Translation */}
          <div className="bg-[#141414] border border-neutral-800 p-3.5 rounded">
            <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 block mb-1">
              ENGLISH TRANSLATION:
            </span>
            <p className="text-xs text-neutral-300 leading-relaxed font-normal italic">
              "{currentDua.english}"
            </p>
          </div>

          {/* Reference Footer */}
          <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-1">
            <span className="font-mono text-red-400">{currentDua.reference}</span>
            <button
              onClick={() => { setCurrentPortal('hisnul-muslim'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-red-500 hover:text-red-400 font-bold uppercase tracking-wider"
            >
              Open Hisnul Muslim Portal →
            </button>
          </div>

        </div>

      </div>

      {/* ==================================================================== */}
      {/* FEATURE 4 & 5: DUAL COLUMN - QUICK TASBEEH & ISLAMIC FAQ ACCORDION   */}
      {/* ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Interactive Mini Tasbeeh Counter */}
        <div className="bg-[#121212] border border-neutral-800 border-t-4 border-t-red-600 rounded-md p-6 shadow-xl text-white space-y-4">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-red-500 block">
                TACTILE DHIKR ENGINE // WEBSITE BOTTOM
              </span>
              <h4 className="text-base font-black uppercase tracking-wider text-white">
                Instant Digital Tasbeeh Clicker
              </h4>
            </div>
            <button
              onClick={() => { setCurrentPortal('tasbeeh'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-xs font-bold text-red-500 hover:text-red-400 uppercase tracking-wider"
            >
              Full Portal →
            </button>
          </div>

          {/* Dhikr Selector Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { phrase: 'سُبْحَانَ اللَّهِ', target: 33, label: 'SubhanAllah (33)' },
              { phrase: 'الْحَمْدُ لِلَّهِ', target: 33, label: 'Alhamdulillah (33)' },
              { phrase: 'اللَّهُ أَكْبَرُ', target: 34, label: 'Allahu Akbar (34)' },
              { phrase: 'أَسْتَغْفِرُ اللَّهَ', target: 100, label: 'Astaghfirullah (100)' },
              { phrase: 'لَا إِلَٰهَ إِلَّا اللَّهُ', target: 100, label: 'Kalimah Tayyibah (100)' }
            ].map(item => (
              <button
                key={item.label}
                onClick={() => {
                  setTasbeehPhrase(item.phrase);
                  setTasbeehTarget(item.target);
                  setTasbeehCount(0);
                  setCompletedMessage(false);
                }}
                className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all cursor-pointer ${
                  tasbeehPhrase === item.phrase
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'bg-neutral-900 border border-neutral-700 text-neutral-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Clicker Card */}
          <div className="bg-[#181818] border border-neutral-800 rounded-md p-6 text-center space-y-4">
            <p className="text-2xl font-arabic text-amber-200 font-bold">
              {tasbeehPhrase}
            </p>

            {/* Big Interactive Clicker Button */}
            <button
              onClick={handleTasbeehClick}
              className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white flex flex-col items-center justify-center shadow-2xl transform active:scale-90 transition-all border-4 border-red-400 cursor-pointer"
            >
              <span className="text-3xl font-black font-mono tracking-tight">{tasbeehCount}</span>
              <span className="text-[9px] font-black uppercase tracking-widest text-red-200">TAP DHIKR</span>
            </button>

            {/* Target Progress Bar */}
            <div className="max-w-xs mx-auto space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                <span>Progress</span>
                <span>{tasbeehCount} / {tasbeehTarget}</span>
              </div>
              <div className="w-full bg-neutral-900 rounded-full h-2 overflow-hidden border border-neutral-800">
                <div 
                  className="bg-red-600 h-full rounded-full transition-all duration-200"
                  style={{ width: `${Math.min(100, (tasbeehCount / tasbeehTarget) * 100)}%` }}
                />
              </div>
            </div>

            {completedMessage && (
              <div className="bg-emerald-950/80 border border-emerald-500 text-emerald-300 py-2 px-4 rounded text-xs font-bold uppercase tracking-wider animate-bounce">
                🎉 Masha\'Allah! Target of {tasbeehTarget} completed. May Allah accept your Dhikr!
              </div>
            )}

            <button
              onClick={handleResetTasbeeh}
              className="text-[11px] text-neutral-500 hover:text-white flex items-center space-x-1 mx-auto cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Counter</span>
            </button>
          </div>
        </div>

        {/* Right Column: Practical Islamic Knowledge FAQ Accordion */}
        <div className="bg-[#121212] border border-neutral-800 border-t-4 border-t-red-600 rounded-md p-6 shadow-xl text-white space-y-4">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-red-500 block">
                AUTHENTIC SCHOLARLY GUIDANCE
              </span>
              <h4 className="text-base font-black uppercase tracking-wider text-white">
                Frequently Asked Islamic Questions (FAQ)
              </h4>
            </div>
            <button
              onClick={() => { setCurrentPortal('qa-mcq-hub'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-xs font-bold text-red-500 hover:text-red-400 uppercase tracking-wider"
            >
              100+ Q&A Hub →
            </button>
          </div>

          <div className="space-y-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isExpanded = expandedFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  className="bg-[#161616] border border-neutral-800 rounded-md overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setExpandedFaqIndex(isExpanded ? null : idx)}
                    className="w-full text-left p-3.5 flex items-center justify-between text-xs font-bold text-neutral-200 hover:text-white hover:bg-[#1a1a1a] transition-colors cursor-pointer"
                  >
                    <span className="pr-3 leading-snug">{item.q}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-red-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-neutral-400 shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="p-4 pt-1 border-t border-neutral-800/80 bg-[#121212] space-y-2.5 text-xs text-neutral-300">
                      <p className="font-arabic text-right text-red-400 font-bold text-[13px]">
                        {item.urduQ}
                      </p>
                      <p className="leading-relaxed text-neutral-300">
                        {item.a}
                      </p>
                      <div className="pt-2">
                        <button
                          onClick={() => { setCurrentPortal(item.portalLink); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                          className="text-[11px] font-black uppercase tracking-wider text-red-500 hover:text-red-400 flex items-center space-x-1"
                        >
                          <span>Explore Related Portal</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* ==================================================================== */}
      {/* FEATURE 6: QUICK SHARE & DISPATCH ACTION HUB                         */}
      {/* ==================================================================== */}
      <div className="bg-[#161616] border border-neutral-800 rounded-md p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white">
        <div className="flex items-center space-x-3 text-left">
          <div className="w-10 h-10 rounded-md bg-red-600/20 text-red-500 flex items-center justify-center shrink-0">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h5 className="font-black uppercase tracking-wider text-white">
              SHARE KHANA KABA WITH FAMILY & MUSLIM COMMUNITY
            </h5>
            <p className="text-neutral-400 text-[11px]">
              Earn continuous reward (Sadaqah Jariyah) by sharing the 24/7 Live Kaaba, Quran, and official APK link.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
          <a
            href="https://api.whatsapp.com/send?text=Experience%2024/7%20Live%20Kaaba,%20114%20Surahs%20Quran,%20Hadith%20and%20Islamic%20Tools%20on%20Khana%20Kaba%20Platform:%20https://median.co/share/zpaqenn#apk"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] uppercase tracking-wider flex items-center space-x-1 cursor-pointer transition-all"
          >
            <span>WhatsApp</span>
          </a>
          <a
            href="https://t.me/share/url?url=https://median.co/share/zpaqenn#apk&text=Khana%20Kaba%20Global%20Islamic%20Platform%20-%20Live%20Broadcast,%20Quran%20&%20App"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded bg-sky-600 hover:bg-sky-700 text-white font-bold text-[11px] uppercase tracking-wider flex items-center space-x-1 cursor-pointer transition-all"
          >
            <span>Telegram</span>
          </a>
          <button
            onClick={() => {
              navigator.clipboard.writeText('https://median.co/share/zpaqenn#apk');
              setCopiedLink(true);
              setTimeout(() => setCopiedLink(false), 3000);
            }}
            className="px-3.5 py-2 rounded bg-neutral-900 border border-neutral-700 hover:border-red-600 text-neutral-300 hover:text-white font-bold text-[11px] uppercase tracking-wider flex items-center space-x-1 cursor-pointer transition-all"
          >
            {copiedLink ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-red-500" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
};
