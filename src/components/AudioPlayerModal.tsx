import React, { useState, useEffect, useRef } from 'react';
import { Surah, Reciter } from '../types';
import { RECITERS } from '../data/mockData';
import { Play, Pause, X, Volume2, RotateCcw, ChevronDown, User, Music, Share2, Check, Repeat, Bookmark } from 'lucide-react';
import { D3Waveform } from './D3Waveform';

interface AudioPlayerModalProps {
  surah: Surah | null;
  reciter: Reciter | null;
  onClose: () => void;
  onSelectReciter?: (reciter: Reciter) => void;
}

export const AudioPlayerModal: React.FC<AudioPlayerModalProps> = ({ surah, reciter, onClose, onSelectReciter }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentReciter, setCurrentReciter] = useState<Reciter | null>(reciter);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [shared, setShared] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [volume, setVolume] = useState(1);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [bookmarkSaved, setBookmarkSaved] = useState(false);
  const [resumed, setResumed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setCurrentReciter(reciter);
  }, [reciter]);

  const getAudioUrl = (surahNum: number, reciterId: string) => {
    const pad3 = (n: number) => String(n).padStart(3, '0');
    const numStr = pad3(surahNum);

    switch (reciterId) {
      case 'sudais':
        return `https://server11.mp3quran.net/sds/${numStr}.mp3`;
      case 'maher':
        return `https://server12.mp3quran.net/maher/${numStr}.mp3`;
      case 'bandar':
        return `https://server6.mp3quran.net/balee/${numStr}.mp3`;
      case 'juhany':
        return `https://server11.mp3quran.net/juhn/${numStr}.mp3`;
      case 'mishary':
      default:
        return `https://server8.mp3quran.net/afs/${numStr}.mp3`;
    }
  };

  const audioSrc = surah && currentReciter ? getAudioUrl(surah.number, currentReciter.id) : '';

  useEffect(() => {
    if (audioRef.current && audioSrc) {
      audioRef.current.volume = volume;
      audioRef.current.playbackRate = playbackSpeed;
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log("Audio loading:", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, audioSrc, volume, playbackSpeed]);

  // Check for saved bookmark on load
  useEffect(() => {
    if (surah && audioRef.current) {
      const saved = localStorage.getItem(`khana_kaba_audio_bookmark_${surah.number}`);
      if (saved && !resumed) {
        try {
          const data = JSON.parse(saved);
          if (data.time && audioRef.current) {
            audioRef.current.currentTime = data.time;
            setResumed(true);
          }
        } catch (e) {}
      }
    }
  }, [surah, resumed]);

  const handleBookmarkTimestamp = () => {
    if (audioRef.current && surah) {
      const time = audioRef.current.currentTime;
      localStorage.setItem(`khana_kaba_audio_bookmark_${surah.number}`, JSON.stringify({
        time,
        reciterId: currentReciter?.id,
        surahName: surah.englishName,
        date: new Date().toLocaleTimeString()
      }));
      setBookmarkSaved(true);
      setTimeout(() => setBookmarkSaved(false), 2500);
    }
  };

  const handleShareAudio = () => {
    const shareText = `Listen to Surah ${surah?.englishName} recited by ${currentReciter?.name} on ISLAM IS ONE: ${window.location.href}`;
    if (navigator.share) {
      navigator.share({
        title: `Surah ${surah?.englishName} - ISLAM IS ONE`,
        text: shareText,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      setShared(true);
      setTimeout(() => setShared(false), 3000);
    }
  };

  if (!surah || !currentReciter) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 border-t-2 border-t-red-600 border-neutral-800 backdrop-blur-md px-4 py-4 shadow-2xl font-sans">
      <audio
        ref={audioRef}
        src={audioSrc}
        autoPlay={isPlaying}
        loop={isLooping}
        onEnded={() => { if (!isLooping) setIsPlaying(false); }}
        onError={() => console.log("Audio stream fallback")}
      />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
        
        {/* Surah Info */}
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-md bg-red-600 flex items-center justify-center text-white font-black font-arabic text-xl shadow-md shrink-0">
            ك
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-black text-red-500 uppercase tracking-widest flex items-center space-x-1.5">
                <Music className="w-3 h-3 text-red-500 animate-bounce" />
                <span>5 IMAMS OF HARAM // AUDIO HD</span>
              </span>
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
            </div>
            <h4 className="text-sm font-black text-white uppercase tracking-wide">
              SURAH #{surah.number} // {surah.englishName} ({surah.name})
            </h4>
            <p className="text-[11px] text-neutral-400 uppercase tracking-wider">{surah.englishNameTranslation} // {surah.numberOfAyahs} AYAHS</p>
          </div>
        </div>

        {/* D3 Visual Waveform Component */}
        <div className="flex items-center">
          <D3Waveform isPlaying={isPlaying} />
        </div>

        {/* Reciter Dropdown Selector */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center space-x-2 bg-[#141414] border border-neutral-700 hover:border-red-600 px-4 py-2 rounded-md text-xs font-black uppercase tracking-wider text-neutral-200 transition-all cursor-pointer"
          >
            <User className="w-3.5 h-3.5 text-red-500" />
            <span className="truncate max-w-[200px]">{currentReciter.name}</span>
            <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
          </button>

          {dropdownOpen && (
            <div className="absolute bottom-full mb-2 left-0 w-80 bg-[#141414] border border-neutral-700 border-t-2 border-t-red-600 rounded-md shadow-2xl py-2 z-50">
              <div className="px-4 py-2 border-b border-neutral-800 text-[10px] font-black text-red-500 uppercase tracking-widest">
                SELECT IMAM OF HARAM (5 RECITERS)
              </div>
              <div className="max-h-60 overflow-y-auto">
                {RECITERS.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setCurrentReciter(r);
                      if (onSelectReciter) onSelectReciter(r);
                      setDropdownOpen(false);
                      setIsPlaying(true);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-xs flex flex-col transition-colors cursor-pointer ${
                      currentReciter.id === r.id ? 'bg-red-600/20 text-red-400 font-black border-l-4 border-red-600' : 'text-neutral-300 hover:bg-neutral-800'
                    }`}
                  >
                    <span className="font-black uppercase tracking-wide">{r.name}</span>
                    <span className="text-[10px] text-red-400 font-arabic">{r.arabicName}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Upgraded Audio Controls: Bookmark, Loop, Volume & Share */}
        <div className="flex items-center space-x-3">
          <button
            onClick={handleBookmarkTimestamp}
            className={`px-3 py-2.5 rounded-md border text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-1 cursor-pointer ${
              bookmarkSaved ? 'bg-red-600 border-red-500 text-white' : 'bg-[#141414] border-neutral-700 text-neutral-300 hover:border-red-600 hover:text-red-500'
            }`}
            title="Bookmark Current Audio Timestamp"
          >
            {bookmarkSaved ? <Check className="w-4 h-4 text-white" /> : <Bookmark className="w-4 h-4 text-red-500" />}
            <span className="hidden sm:inline">{bookmarkSaved ? 'BOOKMARKED' : 'BOOKMARK TIME'}</span>
          </button>

          <button
            onClick={() => setIsLooping(!isLooping)}
            className={`p-2.5 rounded-md border text-xs font-black transition-all cursor-pointer ${
              isLooping ? 'bg-red-600 text-white border-red-500 shadow-lg' : 'bg-[#141414] border-neutral-700 text-neutral-400 hover:text-white hover:border-red-600'
            }`}
            title="Repeat Surah"
          >
            <Repeat className="w-4 h-4" />
          </button>

          <div className="hidden md:flex items-center space-x-1 bg-[#141414] border border-neutral-700 px-2.5 py-1.5 rounded-md">
            <span className="text-[10px] font-black text-red-500 uppercase tracking-widest mr-1">SPEED:</span>
            {[0.5, 1, 1.25, 1.5, 2].map((spd) => (
              <button
                key={spd}
                onClick={() => setPlaybackSpeed(spd)}
                className={`px-1.5 py-0.5 rounded text-[10px] font-black transition-all cursor-pointer ${
                  playbackSpeed === spd ? 'bg-red-600 text-white shadow-sm' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center space-x-2 bg-[#141414] border border-neutral-700 px-3 py-2 rounded-md">
            <Volume2 className="w-4 h-4 text-red-500" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 accent-red-600 cursor-pointer"
            />
          </div>

          <button
            onClick={handleShareAudio}
            className={`px-3 py-2.5 rounded-md border text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer ${
              shared ? 'bg-red-600 border-red-500 text-white' : 'bg-[#141414] border-neutral-700 text-neutral-300 hover:text-red-500 hover:border-red-600'
            }`}
            title="Share Recitation"
          >
            {shared ? <Check className="w-4 h-4 text-white" /> : <Share2 className="w-4 h-4 text-red-500" />}
            <span className="hidden sm:inline">{shared ? 'COPIED' : 'SHARE'}</span>
          </button>

          <button
            onClick={() => {
              if (audioRef.current) {
                if (isPlaying) {
                  audioRef.current.pause();
                } else {
                  audioRef.current.play();
                }
              }
              setIsPlaying(!isPlaying);
            }}
            className="w-10 h-10 rounded-md bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg transition-all font-black cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>

          <button
            onClick={onClose}
            className="p-2.5 rounded-md bg-[#141414] border border-neutral-700 text-neutral-400 hover:text-white hover:border-red-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
