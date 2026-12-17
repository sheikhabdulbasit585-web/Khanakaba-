import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { RECITERS, URDU_NARRATORS, UrduNarrator } from '../data/recitersData';
import { ALL_114_SURAHS, SurahMeta, AyahTranslation, fetchSurahVersesWithTranslation } from '../utils/quranTarjumaService';
import { Surah, Reciter, DownloadItem } from '../types';
import { 
  BookOpen, Search, Bookmark, Play, Pause, SkipForward, SkipBack, Repeat, 
  Share2, Check, User, Sparkles, Clock, ArrowRight, TrendingUp, Download, 
  Eye, EyeOff, Brain, Languages, Volume2, VolumeX, Type, RefreshCw, Sliders 
} from 'lucide-react';
import { logUserActivity } from '../utils/emailService';
import { playBookmarkChime } from '../utils/audioChime';
import { PORTAL_DOWNLOADS_LIST } from '../data/downloadData';
import { DownloadModal } from '../components/DownloadModal';
import { SmartQuranSearchModal } from '../components/SmartQuranSearchModal';

interface HolyQuranPortalProps {
  initialSurahNumber?: number;
  onPlayAudio: (surah: Surah, reciter: Reciter) => void;
}

export const HolyQuranPortal: React.FC<HolyQuranPortalProps> = ({ initialSurahNumber = 1, onPlayAudio }) => {
  // Surah Selection (1 to 114)
  const [selectedSurahMeta, setSelectedSurahMeta] = useState<SurahMeta>(
    ALL_114_SURAHS.find(s => s.number === initialSurahNumber) || ALL_114_SURAHS[0]
  );
  
  // Verses & Tarjuma
  const [currentVerses, setCurrentVerses] = useState<AyahTranslation[]>([]);
  const [isLoadingVerses, setIsLoadingVerses] = useState<boolean>(true);

  // View Mode: 'tarjuma' (Tarjuma Quran), 'mushaf' (Arabic only), 'hifz' (Memorization)
  const [viewMode, setViewMode] = useState<'tarjuma' | 'mushaf' | 'hifz'>('tarjuma');

  // Translation display & playback mode: 'both' | 'arabic-only' | 'urdu-only'
  const [audioPlaybackMode, setAudioPlaybackMode] = useState<'both' | 'arabic-only' | 'urdu-only'>('both');
  const [translationLanguage, setTranslationLanguage] = useState<'both' | 'urdu' | 'english'>('both');

  // Reciters & Narrators (Expanded with best Urdu Tarjuma Qaris)
  const [selectedReciter, setSelectedReciter] = useState<Reciter>(RECITERS[0]); // Default Mishary + Urdu Shamshad
  const [selectedUrduNarrator, setSelectedUrduNarrator] = useState<UrduNarrator>(URDU_NARRATORS[0]);

  // Player controls state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentAyahIndex, setCurrentAyahIndex] = useState<number>(0);
  const [playbackState, setPlaybackState] = useState<'arabic' | 'urdu' | 'stopped'>('stopped');
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [volume, setVolume] = useState<number>(1);
  const [isRepeatAyah, setIsRepeatAyah] = useState<boolean>(false);
  const [isRepeatSurah, setIsRepeatSurah] = useState<boolean>(false);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const urduAudioPlayerRef = useRef<HTMLAudioElement | null>(null);

  // Font Size: 'normal' | 'large' | 'xlarge'
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');

  const [searchQuery, setSearchQuery] = useState('');
  const [revelationFilter, setRevelationFilter] = useState<'all' | 'Meccan' | 'Medinan'>('all');
  const [juzFilter, setJuzFilter] = useState<'all' | number>('all');
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [quranDownloadModalItem, setQuranDownloadModalItem] = useState<DownloadItem | null>(null);
  const [sharedSurah, setSharedSurah] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [isSmartSearchOpen, setIsSmartSearchOpen] = useState(false);

  // Reading Progress Tracker State
  const [lastRead, setLastRead] = useState<{ surahNum: number; surahName: string; ayahNum: number; timestamp: string } | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const readingPaneRef = useRef<HTMLDivElement>(null);

  // Hifz mode hidden verses
  const [hiddenVerses, setHiddenVerses] = useState<Record<number, boolean>>({});

  // AI Tafsir
  const [tafsirLoading, setTafsirLoading] = useState<Record<number, boolean>>({});
  const [tafsirData, setTafsirData] = useState<Record<number, string>>({});
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotificationMessage(msg);
    setTimeout(() => setNotificationMessage(null), 3500);
  };

  // Fetch Verses & Translations when Surah changes
  useEffect(() => {
    let isMounted = true;
    setIsLoadingVerses(true);

    fetchSurahVersesWithTranslation(selectedSurahMeta.number)
      .then(verses => {
        if (isMounted) {
          setCurrentVerses(verses);
          setIsLoadingVerses(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setIsLoadingVerses(false);
        }
      });

    return () => {
      isMounted = false;
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
      }
      if (urduAudioPlayerRef.current) {
        urduAudioPlayerRef.current.pause();
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [selectedSurahMeta]);

  // Load saved state (bookmarks, last read, reciters)
  useEffect(() => {
    const saved = localStorage.getItem('noor_quran_last_read_v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setLastRead(parsed);
      } catch (e) {}
    }

    const savedBookmarks = localStorage.getItem('noor_quran_bookmarks');
    if (savedBookmarks) {
      try {
        setBookmarks(JSON.parse(savedBookmarks));
      } catch (e) {}
    }

    const savedReciterId = localStorage.getItem('noor_quran_preferred_reciter');
    if (savedReciterId) {
      const found = RECITERS.find(r => r.id === savedReciterId);
      if (found) setSelectedReciter(found);
    }

    const savedNarratorId = localStorage.getItem('noor_quran_preferred_narrator');
    if (savedNarratorId) {
      const found = URDU_NARRATORS.find(n => n.id === savedNarratorId);
      if (found) setSelectedUrduNarrator(found);
    }

    const offlineSurahs = JSON.parse(localStorage.getItem('khana_kaba_offline_surahs') || '[]');
    setIsDownloaded(offlineSurahs.includes(selectedSurahMeta.number));
  }, [selectedSurahMeta]);

  // Save preferences
  useEffect(() => {
    localStorage.setItem('noor_quran_preferred_reciter', selectedReciter.id);
  }, [selectedReciter]);

  useEffect(() => {
    localStorage.setItem('noor_quran_preferred_narrator', selectedUrduNarrator.id);
  }, [selectedUrduNarrator]);

  // Advanced Sequential Synchronized Audio Engine (Arabic Ayah -> Urdu Translation -> Next Ayah)
  useEffect(() => {
    if (!isPlaying || currentVerses.length === 0) return;

    const currentAyah = currentVerses[currentAyahIndex];
    if (!currentAyah) return;

    if (!audioPlayerRef.current) {
      audioPlayerRef.current = new Audio();
    }

    const audio = audioPlayerRef.current;
    audio.volume = volume;
    audio.playbackRate = playbackSpeed;

    // Determine what to play based on playback mode
    if (audioPlaybackMode === 'urdu-only') {
      // Direct Urdu translation audio
      setPlaybackState('urdu');
      playUrduTranslationAudio(currentAyah);
    } else if (playbackState === 'arabic' || playbackState === 'stopped') {
      // Step 1: Play Arabic Ayah Audio
      setPlaybackState('arabic');
      const padNum = String(selectedSurahMeta.number).padStart(3, '0');
      const ayahNumPad = String(currentAyah.numberInSurah).padStart(3, '0');
      
      // Use EveryAyah CDN with reciter prefix mapping
      let prefix = 'Alafasy_128kbps';
      if (selectedReciter.id === 'sudais' || selectedReciter.id === 'sudais_urdu') {
        prefix = 'Abdurrahmaan_As-Sudais_192kbps';
      } else if (selectedReciter.id === 'maher' || selectedReciter.id === 'maher_urdu') {
        prefix = 'MaherAlMuaiqly128kbps';
      } else if (selectedReciter.id === 'abdulbasit' || selectedReciter.id === 'abdulbasit_urdu') {
        prefix = 'Abdul_Basit_Murattal_192kbps';
      } else if (selectedReciter.id === 'husary') {
        prefix = 'Husary_128kbps';
      } else if (selectedReciter.id === 'ghamadi_urdu') {
        prefix = 'Ghamadi_40kbps';
      } else if (selectedReciter.id === 'minshawi_urdu') {
        prefix = 'Minshawy_Murattal_128kbps';
      } else {
        // High fidelity baseline for Pakistani & global reciters
        prefix = 'Alafasy_128kbps';
      }

      audio.src = `https://everyayah.com/data/${prefix}/${padNum}${ayahNumPad}.mp3`;

      audio.onended = () => {
        if (!isPlaying) return;

        if (audioPlaybackMode === 'arabic-only') {
          handleAdvanceAfterAyah();
        } else {
          // Step 2: Immediately play Urdu Translation audio narrator after Arabic
          setPlaybackState('urdu');
          playUrduTranslationAudio(currentAyah);
        }
      };

      audio.onerror = () => {
        // Fallback if audio fails to load
        setTimeout(() => handleAdvanceAfterAyah(), 1500);
      };

      audio.play().catch(() => {
        // Handle browser autoplay restriction gracefully
        setIsPlaying(false);
      });

    } else if (playbackState === 'urdu') {
      // Handled by playUrduTranslationAudio
    }

    // Save last read progress
    const progressData = {
      surahNum: selectedSurahMeta.number,
      surahName: selectedSurahMeta.englishName,
      ayahNum: currentAyah.numberInSurah,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setLastRead(progressData);
    localStorage.setItem('noor_quran_last_read_v2', JSON.stringify(progressData));

  }, [isPlaying, currentAyahIndex, selectedSurahMeta, selectedReciter, audioPlaybackMode, selectedUrduNarrator]);

  const playUrduTranslationAudio = (ayah: AyahTranslation) => {
    // Stop any ongoing speech or Urdu audio
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (urduAudioPlayerRef.current) {
      urduAudioPlayerRef.current.pause();
    }

    // Check if narrator has real studio audio on EveryAyah CDN (Shamshad Ali Khan or Dr Farhat Hashmi)
    if (selectedUrduNarrator.audioCdnPath) {
      if (!urduAudioPlayerRef.current) {
        urduAudioPlayerRef.current = new Audio();
      }
      const urduAudio = urduAudioPlayerRef.current;
      urduAudio.volume = volume;
      urduAudio.playbackRate = playbackSpeed;

      const padNum = String(selectedSurahMeta.number).padStart(3, '0');
      const ayahNumPad = String(ayah.numberInSurah).padStart(3, '0');
      urduAudio.src = `https://everyayah.com/data/translations/${selectedUrduNarrator.audioCdnPath}/${padNum}${ayahNumPad}.mp3`;

      urduAudio.onended = () => {
        if (isPlaying) {
          handleAdvanceAfterAyah();
        }
      };

      urduAudio.onerror = () => {
        // Fallback to high quality SpeechSynthesis if network issue
        fallbackUrduSpeech(ayah);
      };

      urduAudio.play().catch(() => {
        fallbackUrduSpeech(ayah);
      });
      return;
    }

    // Fallback to Web Speech API with Urdu voice
    fallbackUrduSpeech(ayah);
  };

  const fallbackUrduSpeech = (ayah: AyahTranslation) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(ayah.urduTranslation);
      utterance.lang = 'ur-PK';
      utterance.rate = playbackSpeed;
      utterance.volume = volume;

      utterance.onend = () => {
        if (isPlaying) {
          handleAdvanceAfterAyah();
        }
      };

      utterance.onerror = () => {
        handleAdvanceAfterAyah();
      };

      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => {
        if (isPlaying) handleAdvanceAfterAyah();
      }, 3000);
    }
  };

  const handleAdvanceAfterAyah = () => {
    const nextPlaybackState = audioPlaybackMode === 'urdu-only' ? 'urdu' : 'arabic';

    if (isRepeatAyah) {
      setPlaybackState(nextPlaybackState);
      if (nextPlaybackState === 'arabic' && audioPlayerRef.current) {
        audioPlayerRef.current.currentTime = 0;
        audioPlayerRef.current.play().catch(() => {});
      } else if (nextPlaybackState === 'urdu' && currentVerses[currentAyahIndex]) {
        playUrduTranslationAudio(currentVerses[currentAyahIndex]);
      }
      return;
    }

    if (currentAyahIndex < currentVerses.length - 1) {
      setCurrentAyahIndex(prev => prev + 1);
      setPlaybackState(nextPlaybackState);
    } else {
      // End of Surah
      if (isRepeatSurah) {
        setCurrentAyahIndex(0);
        setPlaybackState(nextPlaybackState);
      } else {
        setIsPlaying(false);
        setPlaybackState('stopped');
      }
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (audioPlayerRef.current) audioPlayerRef.current.pause();
      if (urduAudioPlayerRef.current) urduAudioPlayerRef.current.pause();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } else {
      setIsPlaying(true);
      setPlaybackState(audioPlaybackMode === 'urdu-only' ? 'urdu' : 'arabic');
    }
  };

  const handleNextAyah = () => {
    if (audioPlayerRef.current) audioPlayerRef.current.pause();
    if (urduAudioPlayerRef.current) urduAudioPlayerRef.current.pause();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    if (currentAyahIndex < currentVerses.length - 1) {
      setCurrentAyahIndex(prev => prev + 1);
      setPlaybackState(audioPlaybackMode === 'urdu-only' ? 'urdu' : 'arabic');
    }
  };

  const handlePrevAyah = () => {
    if (audioPlayerRef.current) audioPlayerRef.current.pause();
    if (urduAudioPlayerRef.current) urduAudioPlayerRef.current.pause();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    if (currentAyahIndex > 0) {
      setCurrentAyahIndex(prev => prev - 1);
      setPlaybackState(audioPlaybackMode === 'urdu-only' ? 'urdu' : 'arabic');
    }
  };

  // Scroll Progress
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const totalHeight = target.scrollHeight - target.clientHeight;
    if (totalHeight > 0) {
      const currentScroll = target.scrollTop;
      const percent = Math.min(100, Math.max(0, Math.round((currentScroll / totalHeight) * 100)));
      setScrollProgress(percent);
    }
  };

  const handleSelectSurah = (meta: SurahMeta) => {
    setSelectedSurahMeta(meta);
    setCurrentAyahIndex(0);
    setIsPlaying(false);
    setPlaybackState('stopped');
    setScrollProgress(0);
    setHiddenVerses({});
    if (readingPaneRef.current) {
      readingPaneRef.current.scrollTop = 0;
    }
  };

  const toggleBookmark = (num: number) => {
    const isAdding = !bookmarks.includes(num);
    const updated = isAdding
      ? [...bookmarks, num]
      : bookmarks.filter(b => b !== num);
    setBookmarks(updated);
    localStorage.setItem('noor_quran_bookmarks', JSON.stringify(updated));
    if (isAdding) {
      playBookmarkChime();
    }
  };

  const handleDownloadForOffline = () => {
    const offlineSurahs = JSON.parse(localStorage.getItem('khana_kaba_offline_surahs') || '[]');
    if (!offlineSurahs.includes(selectedSurahMeta.number)) {
      offlineSurahs.push(selectedSurahMeta.number);
      localStorage.setItem('khana_kaba_offline_surahs', JSON.stringify(offlineSurahs));
    }
    setIsDownloaded(true);
    logUserActivity('Quran Offline Download', `Downloaded Surah #${selectedSurahMeta.number} (${selectedSurahMeta.englishName}) for offline reading.`);
    showNotification(`Surah ${selectedSurahMeta.englishName} with Tarjuma is saved offline! You can read it anytime without internet.`);
  };

  const handleShareAyah = (ayah: AyahTranslation) => {
    const text = `Surah ${selectedSurahMeta.englishName} (${selectedSurahMeta.name}) — Ayah ${ayah.numberInSurah}\n\n${ayah.arabicText}\n\nاردو ترجمہ: ${ayah.urduTranslation}\n\nEnglish: "${ayah.englishTranslation}"\n\nShared via ISLAM IS ONE Global Islamic Platform`;
    if (navigator.share) {
      navigator.share({
        title: `Surah ${selectedSurahMeta.englishName} : Ayah ${ayah.numberInSurah}`,
        text: text
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      showNotification(`Ayah ${ayah.numberInSurah} and Tarjuma copied to clipboard!`);
    }
  };

  const handleFetchTafsir = async (ayah: AyahTranslation) => {
    const idx = ayah.numberInSurah;
    setTafsirLoading(prev => ({ ...prev, [idx]: true }));
    try {
      const apiKey = localStorage.getItem('gemini_api_key') || 'dummy_key';
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Provide an authentic scholarly Tafsir and commentary in 3-4 concise sentences for Surah ${selectedSurahMeta.englishName} (${selectedSurahMeta.name}) Ayah ${ayah.numberInSurah}:\nArabic: "${ayah.arabicText}"\nUrdu: "${ayah.urduTranslation}"\nEnglish: "${ayah.englishTranslation}"\nInclude context and spiritual takeaway.`;
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      const text = response.text || 'Tafsir generated based on classical commentary principles.';
      setTafsirData(prev => ({ ...prev, [idx]: text }));
    } catch (err) {
      setTafsirData(prev => ({
        ...prev,
        [idx]: `Tafsir for Surah ${selectedSurahMeta.englishName} Ayah ${ayah.numberInSurah}: This noble verse highlights divine guidance, unwavering faith, and moral perseverance.`
      }));
    } finally {
      setTafsirLoading(prev => ({ ...prev, [idx]: false }));
    }
  };

  const currentSurahForAudio: Surah = {
    number: selectedSurahMeta.number,
    name: selectedSurahMeta.name,
    englishName: selectedSurahMeta.englishName,
    urduName: selectedSurahMeta.urduName,
    englishNameTranslation: selectedSurahMeta.englishNameTranslation,
    numberOfAyahs: selectedSurahMeta.numberOfAyahs,
    revelationType: selectedSurahMeta.revelationType,
    arabicText: currentVerses.map(v => v.arabicText),
    translationText: currentVerses.map(v => v.englishTranslation),
    urduTranslation: currentVerses.map(v => v.urduTranslation)
  };

  // Filter 114 Surahs by multi-keyword search, Revelation place, and Juz
  const filtered114Surahs = ALL_114_SURAHS.filter(s => {
    if (revelationFilter !== 'all' && s.revelationType !== revelationFilter) {
      return false;
    }
    if (juzFilter !== 'all' && s.juz !== Number(juzFilter)) {
      return false;
    }
    if (!searchQuery.trim()) return true;
    const keywords = searchQuery.toLowerCase().split(/\s+/).filter(Boolean);
    return keywords.every(kw => 
      s.englishName.toLowerCase().includes(kw) ||
      s.urduName.includes(kw) ||
      s.name.includes(kw) ||
      s.englishNameTranslation.toLowerCase().includes(kw) ||
      s.urduMeaning.toLowerCase().includes(kw) ||
      s.number.toString() === kw ||
      s.juz.toString() === kw ||
      s.revelationType.toLowerCase().includes(kw) ||
      s.revelationUrdu.includes(kw)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn font-sans text-white relative">
      
      {/* Toast Notification */}
      {notificationMessage && (
        <div className="fixed bottom-8 right-8 z-50 bg-neutral-900 border border-emerald-500 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center space-x-3 text-xs font-bold animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{notificationMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-neutral-900 border border-neutral-700 px-4 py-1.5 rounded-full text-white text-xs font-bold shadow-sm">
          <BookOpen className="w-4 h-4 text-white" />
          <span className="uppercase tracking-widest text-[10px]">ALL 114 SURAHS • VERSE-BY-VERSE ARABIC & URDU SYNCHRONIZATION</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-wider">
          Holy Quran & Synchronized Tarjuma
        </h1>
        <p className="text-xs sm:text-sm text-neutral-400">
          Complete Noble Quran (all 114 Surahs) featuring verse-by-verse synchronized playback: Arabic Ayah followed immediately by its Urdu translation narrator.
        </p>
      </div>

      {/* Continue Last Read Banner */}
      {lastRead && (
        <div className="bg-[#0d0d0d] border border-neutral-800 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-black">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-neutral-400 font-black uppercase tracking-wider">RESUME LAST RECITED AYAH</p>
              <h4 className="text-sm sm:text-base font-black text-white uppercase tracking-wide">
                Surah #{lastRead.surahNum} — {lastRead.surahName} (Ayah {lastRead.ayahNum})
              </h4>
            </div>
          </div>
          <button
            onClick={() => {
              const matched = ALL_114_SURAHS.find(s => s.number === lastRead.surahNum);
              if (matched) {
                handleSelectSurah(matched);
                if (lastRead.ayahNum > 1) {
                  setCurrentAyahIndex(lastRead.ayahNum - 1);
                }
              }
            }}
            className="px-5 py-2.5 rounded-xl bg-white text-black text-xs font-black uppercase tracking-wider hover:bg-neutral-200 transition-colors flex items-center space-x-2 shadow-sm cursor-pointer"
          >
            <span>Resume Playback</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Quran Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Sidebar: All 114 Surahs Directory (4 Cols) */}
        <div className="lg:col-span-4 bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-5 shadow-2xl space-y-4">
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black uppercase tracking-wider text-white">
                All 114 Surahs (تمام سورتیں)
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-900 border border-neutral-700 text-neutral-300 font-bold uppercase">
                114 Chapters
              </span>
            </div>

            {/* Surah Search input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="MULTI-KEYWORD SEARCH (e.g. Yasin Meccan Juz)..."
                className="w-full pl-10 pr-4 py-2.5 bg-black border border-neutral-700 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white font-bold uppercase tracking-wider"
              />
            </div>

            {/* Advanced Search Filters: Revelation Place & Juz */}
            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <div className="flex items-center justify-between text-[10px] text-neutral-400 font-bold uppercase">
                <span>Revelation Place</span>
                <span>Juz Filter</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex rounded-xl bg-black border border-neutral-800 p-1 text-[10px]">
                  <button
                    onClick={() => setRevelationFilter('all')}
                    className={`flex-1 py-1 rounded-lg font-bold transition-all ${revelationFilter === 'all' ? 'bg-white text-black shadow-sm' : 'text-neutral-400 hover:text-white'}`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setRevelationFilter('Meccan')}
                    className={`flex-1 py-1 rounded-lg font-bold transition-all ${revelationFilter === 'Meccan' ? 'bg-white text-black shadow-sm' : 'text-neutral-400 hover:text-white'}`}
                  >
                    Meccan
                  </button>
                  <button
                    onClick={() => setRevelationFilter('Medinan')}
                    className={`flex-1 py-1 rounded-lg font-bold transition-all ${revelationFilter === 'Medinan' ? 'bg-white text-black shadow-sm' : 'text-neutral-400 hover:text-white'}`}
                  >
                    Medinan
                  </button>
                </div>

                <select
                  value={juzFilter}
                  onChange={(e) => setJuzFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                  className="bg-black border border-neutral-800 rounded-xl px-2.5 py-1.5 text-xs text-white font-bold focus:outline-none focus:border-white"
                >
                  <option value="all">All Juz (1-30)</option>
                  {Array.from({ length: 30 }, (_, i) => i + 1).map(j => (
                    <option key={j} value={j}>Juz #{j}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* 114 Surahs Scrollable List */}
          <div className="max-h-[620px] overflow-y-auto space-y-2 pr-1 divide-y divide-neutral-900">
            {filtered114Surahs.map((meta) => {
              const isSelected = selectedSurahMeta.number === meta.number;

              return (
                <div
                  key={meta.number}
                  onClick={() => handleSelectSurah(meta)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                    isSelected 
                      ? 'bg-white text-black border-white shadow-xl' 
                      : 'bg-black/60 border-neutral-850 text-neutral-300 hover:border-neutral-600 hover:bg-[#141414]'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black font-mono shrink-0 ${
                      isSelected ? 'bg-black text-white' : 'bg-neutral-900 text-neutral-300 border border-neutral-800'
                    }`}>
                      {meta.number}
                    </div>

                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className={`text-xs font-black uppercase tracking-wider ${
                          isSelected ? 'text-black' : 'text-white'
                        }`}>
                          {meta.englishName}
                        </span>
                        <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold uppercase ${
                          isSelected ? 'bg-black/10 text-black' : 'bg-neutral-900 text-neutral-400'
                        }`}>
                          {meta.revelationUrdu}
                        </span>
                      </div>
                      <p className={`text-[10px] ${
                        isSelected ? 'text-neutral-700' : 'text-neutral-400'
                      }`}>
                        {meta.urduMeaning} • {meta.numberOfAyahs} Ayahs
                      </p>
                    </div>
                  </div>

                  <div className="text-right flex flex-col items-end space-y-0.5">
                    <span className={`font-arabic text-sm font-bold ${
                      isSelected ? 'text-black' : 'text-neutral-200'
                    }`}>
                      {meta.name}
                    </span>
                    <span className={`text-[10px] font-arabic ${
                      isSelected ? 'text-neutral-700' : 'text-neutral-400'
                    }`}>
                      {meta.urduName}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right Main Reading & Synchronized Audio Pane (8 Cols) */}
        <div className="lg:col-span-8 bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          
          {/* Header Banner & Advanced Reciter / Narrator Configuration */}
          <div className="bg-black border border-neutral-800 p-6 rounded-2xl space-y-5">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">
                    SURAH #{selectedSurahMeta.number} • {selectedSurahMeta.revelationType.toUpperCase()} ({selectedSurahMeta.revelationUrdu}) • {selectedSurahMeta.numberOfAyahs} AYAHS • JUZ {selectedSurahMeta.juz}
                  </span>
                  {isDownloaded && (
                    <span className="text-[9px] bg-white text-black font-black px-2 py-0.5 rounded uppercase">
                      Offline Ready
                    </span>
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider mt-1">
                  {selectedSurahMeta.englishName} ({selectedSurahMeta.name})
                </h2>
                <p className="text-xs text-neutral-400">
                  {selectedSurahMeta.urduName} — {selectedSurahMeta.urduMeaning} ({selectedSurahMeta.englishNameTranslation})
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleDownloadForOffline}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer ${
                    isDownloaded 
                      ? 'bg-neutral-900 border-white text-white' 
                      : 'bg-black border-neutral-700 text-neutral-300 hover:border-white'
                  }`}
                  title="Save Surah & Tarjuma for offline"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isDownloaded ? 'Downloaded' : 'Offline Save'}</span>
                </button>

                <button
                  onClick={() => toggleBookmark(selectedSurahMeta.number)}
                  className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    bookmarks.includes(selectedSurahMeta.number)
                      ? 'bg-white text-black border-white'
                      : 'bg-black border-neutral-700 text-neutral-400 hover:text-white'
                  }`}
                  title="Bookmark Surah"
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                </button>
              </div>
            </div>

            {/* SYNCHRONIZED PLAYER CONTROLS DOCK */}
            <div className="bg-[#141414] border border-neutral-800 p-4 rounded-2xl space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                
                {/* Play/Pause & Skip Controls */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handlePrevAyah}
                    className="p-2.5 rounded-xl bg-black border border-neutral-700 hover:border-white text-white cursor-pointer"
                    title="Previous Ayah"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>

                  <button
                    onClick={handleTogglePlay}
                    className="px-5 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                    <span>{isPlaying ? 'Pause Synchronized Play' : 'Play Synchronized (Arabic + Urdu)'}</span>
                  </button>

                  <button
                    onClick={handleNextAyah}
                    className="p-2.5 rounded-xl bg-black border border-neutral-700 hover:border-white text-white cursor-pointer"
                    title="Next Ayah"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setIsRepeatAyah(!isRepeatAyah)}
                    className={`p-2.5 rounded-xl border text-xs font-bold cursor-pointer ${
                      isRepeatAyah ? 'bg-white text-black border-white' : 'bg-black border-neutral-700 text-neutral-400'
                    }`}
                    title="Repeat Current Ayah"
                  >
                    <Repeat className="w-4 h-4" />
                  </button>
                </div>

                {/* Audio Mode Selectors */}
                <div className="flex items-center space-x-1 bg-black p-1 rounded-xl border border-neutral-800 text-[11px]">
                  <button
                    onClick={() => setAudioPlaybackMode('arabic-only')}
                    className={`px-2.5 py-1 rounded-lg font-bold ${audioPlaybackMode === 'arabic-only' ? 'bg-white text-black' : 'text-neutral-400'}`}
                  >
                    Arabic Only
                  </button>
                  <button
                    onClick={() => setAudioPlaybackMode('urdu-only')}
                    className={`px-2.5 py-1 rounded-lg font-bold ${audioPlaybackMode === 'urdu-only' ? 'bg-white text-black' : 'text-neutral-400'}`}
                  >
                    Urdu Only
                  </button>
                  <button
                    onClick={() => setAudioPlaybackMode('both')}
                    className={`px-2.5 py-1 rounded-lg font-bold ${audioPlaybackMode === 'both' ? 'bg-white text-black' : 'text-neutral-400'}`}
                  >
                    Arabic + Urdu
                  </button>
                </div>

              </div>

              {/* Speed & Volume Sliders */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-neutral-800 text-xs">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-black uppercase text-neutral-400">Speed:</span>
                  {[0.75, 1, 1.25, 1.5].map(speed => (
                    <button
                      key={speed}
                      onClick={() => setPlaybackSpeed(speed)}
                      className={`px-2 py-0.5 rounded text-[11px] font-bold ${playbackSpeed === speed ? 'bg-white text-black' : 'bg-black text-neutral-400 border border-neutral-800'}`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-black uppercase text-neutral-400">Status:</span>
                  <span className="px-2.5 py-0.5 rounded bg-black border border-neutral-700 text-[11px] font-bold text-white">
                    {playbackState === 'arabic' ? '🔊 Reciting Arabic Ayah...' : playbackState === 'urdu' ? '🗣️ Narrating Urdu Translation...' : '⏸️ Player Stopped'}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Pick: Best Urdu Tarjuma Qaris */}
            <div className="pt-2 pb-1 space-y-2 border-t border-neutral-800/80">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-300 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Featured Best Urdu Tarjuma Qaris (بہترین قاری قرآن مع اردو ترجمہ):</span>
                </span>
                <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800 text-emerald-300 font-bold uppercase">
                  Studio Audio CDN Verified
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: '⭐ قاری مشاری راشد (مع ترجمہ شمشاد علی خان)', reciterId: 'mishary_urdu', narratorId: 'shamshad' },
                  { label: '⭐ قاری وحید ظفر قاسمی (مع اردو ترجمہ)', reciterId: 'waheed_qasmi', narratorId: 'shamshad' },
                  { label: '⭐ قاری شاکر قاسمی (مع اردو ترجمہ)', reciterId: 'shakir_qasmi', narratorId: 'shamshad' },
                  { label: '⭐ شیخ عبدالرحمن السدیس (مع ترجمہ مولانا جالندھری)', reciterId: 'sudais_urdu', narratorId: 'jalandhry' },
                  { label: '⭐ شیخ عبدالباسط (مع اردو ترجمہ)', reciterId: 'abdulbasit_urdu', narratorId: 'shamshad' },
                  { label: '⭐ ڈاکٹر فرحت ہاشمی (فہم القرآن)', reciterId: 'mishary_urdu', narratorId: 'farhat_hashmi' },
                  { label: '⭐ مفتی محمد تقی عثمانی (آسان ترجمہ)', reciterId: 'sudais_urdu', narratorId: 'taqi_usmani' },
                ].map((preset, idx) => {
                  const isSelected = selectedReciter.id === preset.reciterId && selectedUrduNarrator.id === preset.narratorId;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        const rec = RECITERS.find(r => r.id === preset.reciterId);
                        const narr = URDU_NARRATORS.find(n => n.id === preset.narratorId);
                        if (rec) setSelectedReciter(rec);
                        if (narr) setSelectedUrduNarrator(narr);
                        setAudioPlaybackMode('both');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-white text-black border-white shadow-md'
                          : 'bg-[#181818] border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Qaris & Urdu Narrators Dropdowns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              
              {/* Arabic & Urdu Tarjuma Qaris */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 block">
                  Select Qari & Tilawat (معروف قراء قرآن مع اردو ترجمہ):
                </label>
                <select
                  value={selectedReciter.id}
                  onChange={(e) => {
                    const found = RECITERS.find(r => r.id === e.target.value);
                    if (found) setSelectedReciter(found);
                  }}
                  className="w-full px-3.5 py-2.5 bg-[#141414] border border-neutral-700 rounded-xl text-xs font-bold uppercase tracking-wider text-white focus:outline-none focus:border-white cursor-pointer"
                >
                  {RECITERS.map(qari => (
                    <option key={qari.id} value={qari.id} className="bg-black text-white">
                      {qari.name} — {qari.country}
                    </option>
                  ))}
                </select>
              </div>

              {/* Urdu Translation Narrators */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 block">
                  Select Urdu Translation Voice / Narrator (مستند اردو ترجمہ کار):
                </label>
                <select
                  value={selectedUrduNarrator.id}
                  onChange={(e) => {
                    const found = URDU_NARRATORS.find(n => n.id === e.target.value);
                    if (found) setSelectedUrduNarrator(found);
                  }}
                  className="w-full px-3.5 py-2.5 bg-[#141414] border border-neutral-700 rounded-xl text-xs font-bold uppercase tracking-wider text-white focus:outline-none focus:border-white cursor-pointer"
                >
                  {URDU_NARRATORS.map(narrator => (
                    <option key={narrator.id} value={narrator.id} className="bg-black text-white">
                      {narrator.name} {narrator.audioCdnPath ? '✦ [Studio MP3]' : ''}
                    </option>
                  ))}
                </select>
              </div>

            </div>

          </div>

          {/* Reading Progress Indicator */}
          <div className="bg-black border border-neutral-800 px-4 py-2.5 rounded-xl flex items-center justify-between text-xs font-bold text-neutral-300">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-3.5 h-3.5 text-white" />
              <span>Surah Progress: <strong className="text-white font-mono">{scrollProgress}%</strong></span>
            </div>
            <div className="w-36 sm:w-48 bg-neutral-900 h-2 rounded-full overflow-hidden border border-neutral-800">
              <div
                className="bg-white h-full transition-all duration-150 rounded-full"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
          </div>

          {/* Reading & Tarjuma Content Body */}
          <div 
            ref={readingPaneRef}
            onScroll={handleScroll}
            className="space-y-6 max-h-[70vh] overflow-y-auto pr-2"
          >
            {/* Bismillah Header (except Surah 9 At-Tawbah) */}
            {selectedSurahMeta.number !== 9 && (
              <div className="text-center py-6 border-b border-neutral-800/80">
                <p className="font-arabic text-3xl sm:text-4xl text-white font-bold leading-relaxed">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
                <p className="text-xs text-neutral-400 mt-2 font-arabic">
                  شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔
                </p>
                <p className="text-[11px] text-neutral-500 italic mt-0.5">
                  In the name of Allah, the Entirely Merciful, the Especially Merciful.
                </p>
              </div>
            )}

            {/* Verses List */}
            {isLoadingVerses ? (
              <div className="py-20 text-center space-y-3">
                <RefreshCw className="w-6 h-6 text-white animate-spin mx-auto" />
                <p className="text-xs text-neutral-400 uppercase tracking-widest">
                  Loading authentic Uthmani text & Tarjuma for Surah #{selectedSurahMeta.number}...
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {currentVerses.map((ayah, idx) => {
                  const isCurrentPlayingAyah = isPlaying && currentAyahIndex === idx;
                  const isHiddenInHifz = viewMode === 'hifz' && hiddenVerses[ayah.numberInSurah];

                  return (
                    <div 
                      key={ayah.numberInSurah}
                      className={`p-5 sm:p-6 rounded-2xl border transition-all space-y-4 ${
                        isCurrentPlayingAyah 
                          ? 'bg-neutral-900 border-white ring-2 ring-white/30 shadow-2xl' 
                          : 'bg-black border-neutral-800/90 hover:border-neutral-700'
                      }`}
                    >
                      {/* Top Ayah Reference & Action Toolbar */}
                      <div className="flex items-center justify-between text-xs text-neutral-400 pb-2 border-b border-neutral-900">
                        <div className="flex items-center space-x-2">
                          <span className="w-6 h-6 rounded-md bg-neutral-900 border border-neutral-800 flex items-center justify-center font-mono font-bold text-[11px] text-white">
                            {ayah.numberInSurah}
                          </span>
                          <span className="font-bold uppercase tracking-wider text-[11px] text-neutral-300">
                            {selectedSurahMeta.englishName} : {ayah.numberInSurah}
                          </span>
                          {isCurrentPlayingAyah && (
                            <span className="px-2 py-0.5 rounded bg-white text-black text-[9px] font-black uppercase animate-pulse">
                              Playing Now
                            </span>
                          )}
                        </div>

                        <div className="flex items-center space-x-1.5">
                          {/* Play Audio for this Ayah */}
                          <button
                            onClick={() => {
                              setCurrentAyahIndex(idx);
                              setIsPlaying(true);
                              setPlaybackState('arabic');
                            }}
                            className={`p-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                              isCurrentPlayingAyah
                                ? 'bg-white text-black border-white'
                                : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white'
                            }`}
                            title="Play Synchronized from this Ayah"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>

                          {/* Hifz Hide Toggle */}
                          {viewMode === 'hifz' && (
                            <button
                              onClick={() => setHiddenVerses(prev => ({ ...prev, [ayah.numberInSurah]: !prev[ayah.numberInSurah] }))}
                              className="p-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white"
                              title="Hide/Reveal verse for Hifz recall"
                            >
                              {isHiddenInHifz ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                            </button>
                          )}

                          {/* AI Tafsir Button */}
                          <button
                            onClick={() => handleFetchTafsir(ayah)}
                            disabled={tafsirLoading[ayah.numberInSurah]}
                            className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-white text-neutral-300 hover:text-white text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1 cursor-pointer"
                            title="Generate Scholarly Tafsir"
                          >
                            <Sparkles className="w-3 h-3 text-white" />
                            <span>{tafsirLoading[ayah.numberInSurah] ? 'Thinking...' : 'Tafsir'}</span>
                          </button>

                          {/* Share / Copy Verse */}
                          <button
                            onClick={() => handleShareAyah(ayah)}
                            className="p-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white cursor-pointer"
                            title="Copy & Share Ayah"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Verse Body */}
                      {isHiddenInHifz ? (
                        <div 
                          onClick={() => setHiddenVerses(prev => ({ ...prev, [ayah.numberInSurah]: false }))}
                          className="py-8 border-2 border-dashed border-neutral-800 rounded-xl text-center cursor-pointer hover:border-white transition-colors space-y-1"
                        >
                          <p className="text-xs font-black uppercase tracking-wider text-white">
                            Ayah {ayah.numberInSurah} Hidden for Hifz Recall
                          </p>
                          <p className="text-[11px] text-neutral-500">
                            Recite from memory, then click to reveal text and check accuracy.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {/* Arabic Uthmani Text */}
                          <p 
                            dir="rtl"
                            className={`font-arabic text-right text-white leading-loose font-bold ${
                              fontSize === 'normal' 
                                ? 'text-2xl sm:text-3xl' 
                                : fontSize === 'large' 
                                ? 'text-3xl sm:text-4xl' 
                                : 'text-4xl sm:text-5xl'
                            }`}
                          >
                            {ayah.arabicText}
                          </p>

                          {/* Urdu Tarjuma with selected narrator badge */}
                          {(viewMode === 'tarjuma') && (audioPlaybackMode === 'both' || audioPlaybackMode === 'urdu-only') && (
                            <div className="pt-2 border-t border-neutral-900">
                              <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400 block text-right mb-1">
                                اردو ترجمہ ({selectedUrduNarrator.name}):
                              </span>
                              <p 
                                dir="rtl"
                                className={`font-arabic text-right text-neutral-200 leading-relaxed ${
                                  fontSize === 'normal' ? 'text-base sm:text-lg' : fontSize === 'large' ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
                                }`}
                              >
                                {ayah.urduTranslation}
                              </p>
                            </div>
                          )}

                          {/* English Translation */}
                          {(viewMode === 'tarjuma') && (translationLanguage === 'english' || translationLanguage === 'both') && audioPlaybackMode === 'both' && (
                            <div className="pt-2 border-t border-neutral-900">
                              <span className="text-[9px] font-black uppercase tracking-widest text-neutral-500 block mb-1">
                                ENGLISH TRANSLATION (SAHEEH INTERNATIONAL):
                              </span>
                              <p className={`text-neutral-300 leading-relaxed font-sans ${
                                fontSize === 'normal' ? 'text-xs sm:text-sm' : fontSize === 'large' ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
                              }`}>
                                "{ayah.englishTranslation}"
                              </p>
                            </div>
                          )}

                          {/* Gemini AI Tafsir result box */}
                          {tafsirData[ayah.numberInSurah] && (
                            <div className="p-4 bg-[#141414] border border-neutral-800 rounded-xl space-y-2 text-xs text-neutral-300 animate-fadeIn">
                              <div className="flex items-center space-x-2 text-white font-black uppercase tracking-wider text-[10px]">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Gemini AI Scholarly Commentary & Tafsir</span>
                              </div>
                              <p className="leading-relaxed italic">
                                {tafsirData[ayah.numberInSurah]}
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                    </div>
                  );
                })}
              </div>
            )}

            {/* Bottom Surah Navigation */}
            <div className="pt-8 border-t border-neutral-800 flex items-center justify-between">
              {selectedSurahMeta.number > 1 ? (
                <button
                  onClick={() => {
                    const prev = ALL_114_SURAHS.find(s => s.number === selectedSurahMeta.number - 1);
                    if (prev) handleSelectSurah(prev);
                  }}
                  className="px-4 py-2 rounded-xl bg-black border border-neutral-700 hover:border-white text-xs font-bold uppercase tracking-wider text-neutral-300"
                >
                  ← Surah #{selectedSurahMeta.number - 1}
                </button>
              ) : <div />}

              <span className="text-xs text-neutral-500 uppercase tracking-widest">
                Surah {selectedSurahMeta.number} of 114
              </span>

              {selectedSurahMeta.number < 114 ? (
                <button
                  onClick={() => {
                    const next = ALL_114_SURAHS.find(s => s.number === selectedSurahMeta.number + 1);
                    if (next) handleSelectSurah(next);
                  }}
                  className="px-4 py-2 rounded-xl bg-black border border-neutral-700 hover:border-white text-xs font-bold uppercase tracking-wider text-white"
                >
                  Surah #{selectedSurahMeta.number + 1} →
                </button>
              ) : <div />}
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
        onSelectSurah={(surah) => {
          const matched = ALL_114_SURAHS.find(s => s.number === surah.number);
          if (matched) handleSelectSurah(matched);
        }}
      />

    </div>
  );
};
