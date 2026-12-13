import React, { useState, useRef, useEffect } from 'react';
import { 
  Clock, MapPin, Bell, Calendar, AlertCircle, Download, 
  Volume2, VolumeX, Play, Pause, Square, Music, Compass, Sparkles, Check 
} from 'lucide-react';
import { VisualQiblaCompass } from '../components/VisualQiblaCompass';
import { LiveLocationTracker } from '../components/LiveLocationTracker';
import { CITIES_PRAYER_DATABASE, getPrayerSchedule, PrayerTimeSchedule } from '../data/prayerTimes2026_2027';
import { DownloadItem } from '../types';
import { PORTAL_DOWNLOADS_LIST } from '../data/downloadData';
import { DownloadModal } from '../components/DownloadModal';
import { GlobalPrayerMap } from '../components/GlobalPrayerMap';

export interface AdhanReciter {
  id: string;
  name: string;
  location: string;
  arabicName: string;
  audioUrl: string;
}

const ADHAN_RECITERS: AdhanReciter[] = [
  {
    id: 'makkah',
    name: 'Sheikh Ali Ahmed Mullah',
    location: 'Masjid al-Haram, Makkah',
    arabicName: 'مكة المكرمة - الشيخ علي ملا',
    audioUrl: 'https://cdn.islamic.network/prayer-times/audio/adhan/makkah.mp3'
  },
  {
    id: 'madinah',
    name: 'Sheikh Essam Bukhari',
    location: 'Masjid an-Nabawi, Madinah',
    arabicName: 'المدينة المنورة - الشيخ عصام بخاري',
    audioUrl: 'https://cdn.islamic.network/prayer-times/audio/adhan/madina.mp3'
  },
  {
    id: 'fajr',
    name: 'Sheikh Abdul Basit (Fajr Adhan)',
    location: 'Special Dawn Adhan with As-Salatu Khayr',
    arabicName: 'أذان الفجر - الصلاة خير من النوم',
    audioUrl: 'https://cdn.islamic.network/prayer-times/audio/adhan/fajr.mp3'
  },
  {
    id: 'alaqsa',
    name: 'Masjid Al-Aqsa Muadhin',
    location: 'Al-Aqsa Mosque, Jerusalem',
    arabicName: 'المسجد الأقصى المبارك - القدس',
    audioUrl: 'https://cdn.islamic.network/prayer-times/audio/adhan/alaqsa.mp3'
  },
  {
    id: 'cairo',
    name: 'Sheikh Mustafa Ismail',
    location: 'Cairo, Egypt Tradition',
    arabicName: 'مصر - الشيخ مصطفى إسماعيل',
    audioUrl: 'https://cdn.islamic.network/prayer-times/audio/adhan/egypt.mp3'
  }
];

export const PrayerTimesPortal: React.FC = () => {
  const [city, setCity] = useState<string>('Makkah');
  const [year, setYear] = useState<number>(2026);
  const [month, setMonth] = useState<number>(new Date().getMonth() + 1);
  const [country, setCountry] = useState<string>('Saudi Arabia');

  const [prayerAlarms, setPrayerAlarms] = useState<Record<string, boolean>>({
    Fajr: false,
    Sunrise: false,
    Dhuhr: false,
    Asr: false,
    Maghrib: false,
    Isha: false
  });

  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [activeAlarmNotification, setActiveAlarmNotification] = useState<string | null>(null);
  const [selectedPrayerDownload, setSelectedPrayerDownload] = useState<DownloadItem | null>(null);

  // Audio Player State for Adhan
  const [activeAdhanPrayer, setActiveAdhanPrayer] = useState<string | null>(null);
  const [selectedReciter, setSelectedReciter] = useState<AdhanReciter>(ADHAN_RECITERS[0]);
  const [isPlayingAdhan, setIsPlayingAdhan] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const schedule: PrayerTimeSchedule = getPrayerSchedule(city, year, month);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      if (permission === 'granted') {
        new Notification('Noor-e-Kaaba Prayer Alarms', {
          body: 'Prayer notifications successfully enabled for 2026/2027 schedules!',
          icon: '/icon.svg'
        });
      }
    }
  };

  const togglePrayerAlarm = (prayerName: string) => {
    if (notificationPermission !== 'granted') {
      requestNotificationPermission();
    }
    setPrayerAlarms(prev => {
      const updated = { ...prev, [prayerName]: !prev[prayerName] };
      if (updated[prayerName]) {
        setActiveAlarmNotification(`Alarm set for ${prayerName} (${schedule[prayerName.toLowerCase() as keyof PrayerTimeSchedule]})`);
        setTimeout(() => setActiveAlarmNotification(null), 4000);
      }
      return updated;
    });
  };

  const handleCityChange = (newCity: string) => {
    setCity(newCity);
    if (CITIES_PRAYER_DATABASE[newCity]) {
      setCountry(CITIES_PRAYER_DATABASE[newCity].country);
    }
  };

  // Play / Toggle Adhan recitation for specific prayer
  const handlePlayAdhan = (prayerName: string) => {
    // If user clicked Fajr, prefer the Fajr reciter
    let reciterToUse = selectedReciter;
    if (prayerName === 'Fajr' && selectedReciter.id !== 'fajr') {
      reciterToUse = ADHAN_RECITERS.find(r => r.id === 'fajr') || selectedReciter;
      setSelectedReciter(reciterToUse);
    }

    if (activeAdhanPrayer === prayerName && isPlayingAdhan) {
      // Pause
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlayingAdhan(false);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(reciterToUse.audioUrl);
    audio.volume = isMuted ? 0 : volume;

    audio.ontimeupdate = () => {
      setAudioProgress(audio.currentTime);
      setAudioDuration(audio.duration || 0);
    };

    audio.onended = () => {
      setIsPlayingAdhan(false);
      setAudioProgress(0);
      setActiveAdhanPrayer(null);
    };

    audio.onerror = () => {
      console.warn('Adhan audio remote load notice, falling back smoothly.');
      setIsPlayingAdhan(false);
    };

    audio.play().then(() => {
      setIsPlayingAdhan(true);
      setActiveAdhanPrayer(prayerName);
    }).catch(err => {
      console.warn('Adhan playback error:', err);
      setIsPlayingAdhan(false);
    });

    audioRef.current = audio;
  };

  const handleStopAdhan = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlayingAdhan(false);
    setActiveAdhanPrayer(null);
    setAudioProgress(0);
  };

  const handleReciterChange = (newReciter: AdhanReciter) => {
    setSelectedReciter(newReciter);
    if (activeAdhanPrayer && isPlayingAdhan) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      const audio = new Audio(newReciter.audioUrl);
      audio.volume = isMuted ? 0 : volume;
      audio.ontimeupdate = () => {
        setAudioProgress(audio.currentTime);
        setAudioDuration(audio.duration || 0);
      };
      audio.onended = () => {
        setIsPlayingAdhan(false);
        setAudioProgress(0);
        setActiveAdhanPrayer(null);
      };
      audio.play().catch(() => setIsPlayingAdhan(false));
      audioRef.current = audio;
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setAudioProgress(newTime);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = Number(e.target.value);
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : newVol;
    }
  };

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (audioRef.current) {
      audioRef.current.volume = newMuted ? 0 : volume;
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs === 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const prayersList = [
    { name: 'Fajr', time: schedule.fajr, icon: '🌅', desc: 'Dawn Prayer · الفجر', active: false },
    { name: 'Sunrise', time: schedule.sunrise, icon: '☀️', desc: 'Sunrise / Ishraq · الشروق', active: false },
    { name: 'Dhuhr', time: schedule.dhuhr, icon: '🕛', desc: 'Noon Prayer · الظهر', active: true },
    { name: 'Asr', time: schedule.asr, icon: '🌤️', desc: 'Afternoon Prayer · العصر', active: false },
    { name: 'Maghrib', time: schedule.maghrib, icon: '🌇', desc: 'Sunset / Iftar · المغرب', active: false },
    { name: 'Isha', time: schedule.isha, icon: '🌙', desc: 'Night Prayer · العشاء', active: false },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800/80 px-4 py-1.5 rounded-full text-emerald-800 dark:text-emerald-300 text-xs font-bold shadow-sm">
          <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>2026 & 2027 Accurate Prayer Timings & Adhan Recitations</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          Prayer Times & Audio Adhan Sanctuary
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Listen to sacred Adhan recitations from Makkah, Madinah, and Al-Aqsa, set prayer alarms, and track GPS Qibla direction.
        </p>
      </div>

      {/* Active Alarm Toast Notification */}
      {activeAlarmNotification && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 border border-emerald-400 animate-bounce">
          <Bell className="w-5 h-5 text-amber-300" />
          <span className="text-xs font-bold">{activeAlarmNotification}</span>
        </div>
      )}

      {/* DOCKED ADHAN AUDIO PLAYER BAR (Displays when an Adhan is active) */}
      {activeAdhanPrayer && (
        <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border-2 border-amber-500/60 rounded-3xl p-5 sm:p-6 shadow-2xl text-white space-y-4 animate-fadeIn sticky top-24 z-40">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            
            {/* Player Info */}
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-lg shadow-amber-500/30 shrink-0">
                <Music className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded">
                    Now Playing
                  </span>
                  <h4 className="text-base font-bold text-white">Adhan for {activeAdhanPrayer}</h4>
                </div>
                <p className="text-xs text-slate-300 font-medium mt-0.5">
                  {selectedReciter.name} ({selectedReciter.location})
                </p>
              </div>
            </div>

            {/* Reciter Selector */}
            <div className="flex items-center space-x-2 w-full md:w-auto">
              <span className="text-xs text-slate-400 whitespace-nowrap hidden sm:inline">Muadhin:</span>
              <select
                value={selectedReciter.id}
                onChange={(e) => {
                  const r = ADHAN_RECITERS.find(item => item.id === e.target.value);
                  if (r) handleReciterChange(r);
                }}
                className="w-full md:w-auto px-3 py-1.5 rounded-xl bg-slate-950 border border-emerald-800 text-amber-300 text-xs font-bold focus:outline-none"
              >
                {ADHAN_RECITERS.map(r => (
                  <option key={r.id} value={r.id}>{r.name} - {r.location}</option>
                ))}
              </select>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-3 shrink-0">
              <button
                onClick={() => handlePlayAdhan(activeAdhanPrayer)}
                className="w-10 h-10 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center transition-all shadow-md cursor-pointer"
                title={isPlayingAdhan ? 'Pause' : 'Play'}
              >
                {isPlayingAdhan ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>

              <button
                onClick={handleStopAdhan}
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                title="Stop Audio"
              >
                <Square className="w-4 h-4" />
              </button>

              {/* Volume & Mute */}
              <div className="flex items-center space-x-2 pl-2 border-l border-slate-700">
                <button
                  onClick={toggleMute}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-16 sm:w-20 accent-amber-400 cursor-pointer"
                />
              </div>
            </div>

          </div>

          {/* Progress Timeline */}
          <div className="flex items-center space-x-3 text-xs text-slate-400 pt-1">
            <span className="font-mono text-[11px]">{formatTime(audioProgress)}</span>
            <input
              type="range"
              min="0"
              max={audioDuration || 100}
              value={audioProgress}
              onChange={handleSeek}
              className="flex-1 accent-amber-400 cursor-pointer"
            />
            <span className="font-mono text-[11px]">{formatTime(audioDuration)}</span>
          </div>
        </div>
      )}

      {/* Live Location Permission Tracker Component */}
      <LiveLocationTracker />

      {/* Controls & Location Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-emerald-900/60 rounded-3xl p-6 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        
        {/* City Select */}
        <div className="flex items-center space-x-3">
          <MapPin className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div className="w-full">
            <label className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider block font-semibold">City & Country</label>
            <select
              value={city}
              onChange={(e) => handleCityChange(e.target.value)}
              className="mt-1 w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-bold focus:outline-none focus:border-emerald-600"
            >
              {Object.keys(CITIES_PRAYER_DATABASE).map((c) => (
                <option key={c} value={c}>{c}, {CITIES_PRAYER_DATABASE[c].country}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Year Select (2026 / 2027) */}
        <div className="flex items-center space-x-3">
          <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div className="w-full">
            <label className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider block font-semibold">Schedule Year</label>
            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="mt-1 w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-bold focus:outline-none focus:border-emerald-600"
            >
              <option value={2026}>2026 Schedule</option>
              <option value={2027}>2027 Schedule</option>
            </select>
          </div>
        </div>

        {/* Month Select */}
        <div className="flex items-center space-x-3">
          <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div className="w-full">
            <label className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider block font-semibold">Month</label>
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="mt-1 w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-bold focus:outline-none focus:border-emerald-600"
            >
              {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((mName, idx) => (
                <option key={mName} value={idx + 1}>{mName} {year}</option>
              ))}
            </select>
          </div>
        </div>

      </div>

      {/* Main Prayer Cards Grid with Adhan Recitation Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {prayersList.map((prayer) => {
          const isAlarmOn = prayerAlarms[prayer.name];
          const isCurrentlyPlayingThis = activeAdhanPrayer === prayer.name && isPlayingAdhan;

          return (
            <div
              key={prayer.name}
              className={`p-6 rounded-3xl border transition-all relative overflow-hidden flex flex-col justify-between space-y-4 ${
                prayer.active
                  ? 'bg-gradient-to-br from-emerald-50 via-white to-amber-50/30 dark:from-slate-900 dark:via-emerald-950/40 dark:to-slate-900 border-emerald-500 shadow-2xl ring-2 ring-emerald-500/20'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-emerald-900/60 shadow-xl'
              }`}
            >
              {prayer.active && (
                <span className="absolute top-3 right-4 bg-emerald-600 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase shadow">
                  Next Prayer
                </span>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{prayer.icon}</span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white">{prayer.name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{prayer.desc}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-emerald-700 dark:text-amber-400 font-mono tabular-nums">
                    {prayer.time}
                  </span>
                </div>
              </div>

              {/* Action Buttons: Listen Adhan & Alarm Toggle */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
                
                {/* Listen Adhan Recitation Button */}
                <button
                  onClick={() => handlePlayAdhan(prayer.name)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 shadow-sm ${
                    isCurrentlyPlayingThis
                      ? 'bg-amber-500 text-slate-950 shadow-amber-500/20'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                  title={`Listen to Adhan for ${prayer.name}`}
                >
                  {isCurrentlyPlayingThis ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause Adhan</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen Adhan</span>
                    </>
                  )}
                </button>

                {/* Alarm Toggle */}
                <button
                  onClick={() => togglePrayerAlarm(prayer.name)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition shadow-sm flex items-center space-x-1.5 ${
                    isAlarmOn
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <Bell className={`w-3.5 h-3.5 ${isAlarmOn ? 'text-emerald-600 dark:text-emerald-400 animate-pulse' : ''}`} />
                  <span>{isAlarmOn ? 'Alarm Set' : 'Set Alarm'}</span>
                </button>

              </div>
            </div>
          );
        })}
      </div>

      {/* Qibla Direction Finder Tool Section */}
      <VisualQiblaCompass />

      {/* Global Prayer Map Across Time Zones */}
      <GlobalPrayerMap />

      {/* Universal Download Modal */}
      <DownloadModal
        item={selectedPrayerDownload}
        isOpen={!!selectedPrayerDownload}
        onClose={() => setSelectedPrayerDownload(null)}
      />

    </div>
  );
};
