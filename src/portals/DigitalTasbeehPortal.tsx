import React, { useState, useEffect, useRef } from 'react';
import { 
  Disc, RotateCcw, Volume2, VolumeX, Sparkles, Plus, History, 
  Smartphone, Maximize2, Minimize2, Check, Target, Compass, 
  Flame, Award, Layers, Save, Trash2, ArrowRight, Share2 
} from 'lucide-react';
import { VisualQiblaCompass } from '../components/VisualQiblaCompass';

interface TasbeehItem {
  id: string;
  name: string;
  arabic: string;
  meaning: string;
  defaultTarget: number;
}

const DEFAULT_PRESETS: TasbeehItem[] = [
  { id: 'subhanallah', name: 'SubhanAllah', arabic: 'سُبْحَانَ اللَّهِ', meaning: 'Glory be to Allah', defaultTarget: 33 },
  { id: 'alhamdulillah', name: 'Alhamdulillah', arabic: 'الْحَمْدُ لِلَّهِ', meaning: 'All praise is for Allah', defaultTarget: 33 },
  { id: 'allahuakbar', name: 'Allahu Akbar', arabic: 'اللَّهُ أَكْبَرُ', meaning: 'Allah is the Greatest', defaultTarget: 34 },
  { id: 'astaghfirullah', name: 'Astaghfirullah', arabic: 'أَسْتَغْفِرُ اللَّهَ', meaning: 'I seek forgiveness from Allah', defaultTarget: 100 },
  { id: 'lailahaillallah', name: 'La ilaha illallah', arabic: 'لَا إِلَهَ إِلَّا اللَّهُ', meaning: 'There is no deity worthy of worship except Allah', defaultTarget: 100 },
  { id: 'durood', name: 'Durood Sharif', arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ', meaning: 'Peace and blessings upon Prophet Muhammad ﷺ', defaultTarget: 100 },
  { id: 'hasbunallah', name: 'Hasbunallah', arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', meaning: 'Allah is sufficient for us and He is the best Disposer of affairs', defaultTarget: 100 },
  { id: 'ayatkareema', name: 'Ayat-e-Kareema', arabic: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ', meaning: 'There is no deity except You; exalted are You. Indeed, I was of the wrongdoers', defaultTarget: 313 }
];

export const DigitalTasbeehPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tasbeeh' | 'qibla' | 'history'>('tasbeeh');
  const [selectedZikr, setSelectedZikr] = useState<TasbeehItem>(DEFAULT_PRESETS[0]);
  const [count, setCount] = useState<number>(0);
  const [roundsCompleted, setRoundsCompleted] = useState<number>(0);
  const [targetCount, setTargetCount] = useState<number>(33);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [vibrateEnabled, setVibrateEnabled] = useState<boolean>(true);
  const [isZenMode, setIsZenMode] = useState<boolean>(false);
  const [customPresets, setCustomPresets] = useState<TasbeehItem[]>([]);
  const [isAddingCustom, setIsAddingCustom] = useState<boolean>(false);
  const [newZikrName, setNewZikrName] = useState('');
  const [newZikrArabic, setNewZikrArabic] = useState('');
  const [newZikrMeaning, setNewZikrMeaning] = useState('');
  const [newZikrTarget, setNewZikrTarget] = useState('100');

  // Stats & History
  const [history, setHistory] = useState<{ id: string; date: string; name: string; count: number; rounds: number }[]>([]);
  const [dailyTotal, setDailyTotal] = useState<number>(0);
  const [streakDays, setStreakDays] = useState<number>(1);

  // Audio Context Synthesizer for instant satisfying bead sound without asset loading
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxRef.current && AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      if (audioCtxRef.current) {
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(580, audioCtxRef.current.currentTime);
        osc.frequency.exponentialRampToValueAtTime(140, audioCtxRef.current.currentTime + 0.04);
        gain.gain.setValueAtTime(0.3, audioCtxRef.current.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtxRef.current.currentTime + 0.04);
        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);
        osc.start();
        osc.stop(audioCtxRef.current.currentTime + 0.04);
      }
    } catch (e) {}
  };

  const playCompletionChime = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = audioCtxRef.current || new AudioCtx();
        const now = ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
          gain.gain.setValueAtTime(0.2, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.3);
        });
      }
    } catch (e) {}
  };

  // Load saved data
  useEffect(() => {
    const savedHistory = localStorage.getItem('noor_tasbeeh_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {}
    }

    const savedCustom = localStorage.getItem('noor_tasbeeh_custom_presets');
    if (savedCustom) {
      try {
        setCustomPresets(JSON.parse(savedCustom));
      } catch (e) {}
    }

    const todayStr = new Date().toISOString().split('T')[0];
    const savedDaily = localStorage.getItem(`noor_tasbeeh_daily_${todayStr}`);
    if (savedDaily) {
      setDailyTotal(parseInt(savedDaily, 10) || 0);
    }
  }, []);

  // Keyboard Spacebar counter
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && activeTab === 'tasbeeh') {
        e.preventDefault();
        handleIncrement();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [count, targetCount, activeTab, selectedZikr]);

  const handleIncrement = () => {
    playClickSound();

    if (vibrateEnabled && navigator.vibrate) {
      navigator.vibrate(35);
    }

    const newCount = count + 1;
    const newDaily = dailyTotal + 1;
    setDailyTotal(newDaily);
    const todayStr = new Date().toISOString().split('T')[0];
    localStorage.setItem(`noor_tasbeeh_daily_${todayStr}`, newDaily.toString());

    // Check if round completed
    if (targetCount > 0 && newCount >= targetCount) {
      setCount(0);
      setRoundsCompleted(prev => prev + 1);
      playCompletionChime();

      if (vibrateEnabled && navigator.vibrate) {
        navigator.vibrate([100, 50, 150]);
      }

      // Add to history
      const newEntry = {
        id: Date.now().toString(),
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' }),
        name: selectedZikr.name,
        count: targetCount,
        rounds: roundsCompleted + 1
      };

      setHistory(prev => {
        const updated = [newEntry, ...prev.slice(0, 49)];
        localStorage.setItem('noor_tasbeeh_history', JSON.stringify(updated));
        return updated;
      });
    } else {
      setCount(newCount);
    }
  };

  const handleReset = () => {
    if (count > 0) {
      const newEntry = {
        id: Date.now().toString(),
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' }),
        name: selectedZikr.name,
        count: count,
        rounds: roundsCompleted
      };
      setHistory(prev => {
        const updated = [newEntry, ...prev.slice(0, 49)];
        localStorage.setItem('noor_tasbeeh_history', JSON.stringify(updated));
        return updated;
      });
    }
    setCount(0);
  };

  const handleFullReset = () => {
    handleReset();
    setRoundsCompleted(0);
  };

  const handleSelectZikr = (item: TasbeehItem) => {
    setSelectedZikr(item);
    setTargetCount(item.defaultTarget);
    setCount(0);
    setRoundsCompleted(0);
  };

  const handleSaveCustomZikr = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newZikrName.trim()) return;

    const newItem: TasbeehItem = {
      id: `custom_${Date.now()}`,
      name: newZikrName.trim(),
      arabic: newZikrArabic.trim() || newZikrName.trim(),
      meaning: newZikrMeaning.trim() || 'Custom user supplication',
      defaultTarget: parseInt(newZikrTarget, 10) || 100
    };

    const updated = [...customPresets, newItem];
    setCustomPresets(updated);
    localStorage.setItem('noor_tasbeeh_custom_presets', JSON.stringify(updated));
    setSelectedZikr(newItem);
    setTargetCount(newItem.defaultTarget);
    setCount(0);
    setRoundsCompleted(0);
    setIsAddingCustom(false);
    setNewZikrName('');
    setNewZikrArabic('');
    setNewZikrMeaning('');
  };

  const handleDeleteCustomZikr = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = customPresets.filter(item => item.id !== id);
    setCustomPresets(updated);
    localStorage.setItem('noor_tasbeeh_custom_presets', JSON.stringify(updated));
    if (selectedZikr.id === id) {
      handleSelectZikr(DEFAULT_PRESETS[0]);
    }
  };

  // Progress percentage
  const progressPercent = targetCount > 0 ? Math.min(100, Math.round((count / targetCount) * 100)) : 0;
  const allPresets = [...DEFAULT_PRESETS, ...customPresets];

  // Zen Mode Render
  if (isZenMode) {
    return (
      <div 
        onClick={handleIncrement}
        className="fixed inset-0 z-50 bg-black text-white flex flex-col justify-between p-6 sm:p-10 select-none cursor-pointer font-sans"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest text-neutral-400">ZEN FOCUS MODE</span>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setIsZenMode(false); }}
            className="p-3 rounded-full bg-neutral-900 border border-neutral-700 hover:border-white text-white"
            title="Exit Zen Mode"
          >
            <Minimize2 className="w-5 h-5" />
          </button>
        </div>

        {/* Center Big Tap Target */}
        <div className="text-center space-y-6">
          <p className="font-arabic text-3xl sm:text-5xl text-neutral-200 leading-relaxed font-bold">
            {selectedZikr.arabic}
          </p>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-wider text-white">
            {selectedZikr.name}
          </h2>

          <div className="w-60 h-60 sm:w-80 sm:h-80 mx-auto rounded-full border-4 border-neutral-800 bg-[#0d0d0d] flex flex-col items-center justify-center shadow-2xl relative">
            <span className="text-7xl sm:text-9xl font-black tracking-tight text-white font-mono">
              {count}
            </span>
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest mt-2">
              Target: {targetCount} • Round: {roundsCompleted + 1}
            </span>
          </div>

          <p className="text-xs text-neutral-500 uppercase tracking-widest">
            TAP ANYWHERE ON SCREEN OR PRESS SPACEBAR
          </p>
        </div>

        <div className="flex items-center justify-between text-xs text-neutral-400 border-t border-neutral-900 pt-4">
          <span>Today: {dailyTotal} Dhikr</span>
          <button
            onClick={(e) => { e.stopPropagation(); handleReset(); }}
            className="text-neutral-400 hover:text-white uppercase font-bold"
          >
            Reset Count
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn font-sans text-white">
      
      {/* Portal Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-neutral-900 border border-neutral-700 px-4 py-1.5 rounded-full text-white text-xs font-bold shadow-sm">
          <Disc className="w-4 h-4 text-white animate-spin" />
          <span className="uppercase tracking-widest text-[10px]">DIGITAL TASBEEH COUNTER & VISUAL QIBLA COMPASS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-wider">
          Digital Tasbeeh & Qibla
        </h1>
        <p className="text-xs sm:text-sm text-neutral-400">
          Interactive Dhikr counter with bead haptics, rounds tracking, custom prayers, and live GPS Qibla compass alignment.
        </p>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex justify-center">
        <div className="inline-flex bg-[#0d0d0d] border border-neutral-800 p-1.5 rounded-2xl shadow-xl gap-1">
          <button
            onClick={() => setActiveTab('tasbeeh')}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 cursor-pointer ${
              activeTab === 'tasbeeh'
                ? 'bg-white text-black shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Disc className="w-4 h-4" />
            <span>Digital Tasbeeh</span>
          </button>

          <button
            onClick={() => setActiveTab('qibla')}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 cursor-pointer ${
              activeTab === 'qibla'
                ? 'bg-white text-black shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Visual Qibla Compass</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 cursor-pointer ${
              activeTab === 'history'
                ? 'bg-white text-black shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <History className="w-4 h-4" />
            <span>History & Stats</span>
          </button>
        </div>
      </div>

      {/* TAB 1: DIGITAL TASBEEH COUNTER */}
      {activeTab === 'tasbeeh' && (
        <div className="space-y-8">
          
          {/* Daily Goal & Streak Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#0d0d0d] border border-neutral-800 p-4 rounded-2xl text-center space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">TODAY'S DHIKR</span>
              <p className="text-2xl font-black text-white font-mono">{dailyTotal}</p>
            </div>
            <div className="bg-[#0d0d0d] border border-neutral-800 p-4 rounded-2xl text-center space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">ROUNDS FINISHED</span>
              <p className="text-2xl font-black text-white font-mono">{roundsCompleted}</p>
            </div>
            <div className="bg-[#0d0d0d] border border-neutral-800 p-4 rounded-2xl text-center space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">TARGET LIMIT</span>
              <p className="text-2xl font-black text-white font-mono">{targetCount}</p>
            </div>
            <div className="bg-[#0d0d0d] border border-neutral-800 p-4 rounded-2xl text-center space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">ACTIVE STREAK</span>
              <p className="text-2xl font-black text-white flex items-center justify-center space-x-1">
                <span>🔥</span>
                <span className="font-mono">{streakDays} Day</span>
              </p>
            </div>
          </div>

          {/* Main Interactive Counter Card */}
          <div className="bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden space-y-8">
            
            {/* Top Toolbar Controls */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800/80">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    soundEnabled ? 'bg-white text-black border-white' : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                  }`}
                  title="Toggle Audio Feedback"
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setVibrateEnabled(!vibrateEnabled)}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    vibrateEnabled ? 'bg-white text-black border-white' : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                  }`}
                  title="Toggle Haptic Vibration"
                >
                  <Smartphone className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsZenMode(true)}
                  className="px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-white text-xs font-bold uppercase tracking-wider text-neutral-300 flex items-center space-x-1.5 transition-all"
                  title="Fullscreen Zen Mode"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Zen Mode</span>
                </button>

                <button
                  onClick={handleReset}
                  className="px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-rose-500 text-xs font-bold uppercase tracking-wider text-neutral-300 hover:text-rose-400 flex items-center space-x-1.5 transition-all"
                  title="Reset Active Count"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Zikr Header & Meaning */}
            <div className="text-center space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">
                ACTIVE DHIKR // کلمہ تسبیح
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-arabic text-neutral-100">
                {selectedZikr.arabic}
              </h2>
              <p className="text-base font-black text-white uppercase tracking-wider">
                {selectedZikr.name}
              </p>
              <p className="text-xs text-neutral-400 max-w-md mx-auto">
                "{selectedZikr.meaning}"
              </p>
            </div>

            {/* Circular Counter Dial */}
            <div className="flex flex-col items-center justify-center py-4 select-none">
              <div 
                onClick={handleIncrement}
                className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border-4 border-neutral-800 bg-black flex flex-col items-center justify-center shadow-2xl cursor-pointer transform hover:scale-102 active:scale-95 transition-all group"
              >
                {/* Circular SVG Progress Ring */}
                <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="46%"
                    className="stroke-neutral-800 fill-none"
                    strokeWidth="4"
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    r="46%"
                    className="stroke-white fill-none transition-all duration-150"
                    strokeWidth="6"
                    strokeDasharray="289%"
                    strokeDashoffset={`${289 - (289 * progressPercent) / 100}%`}
                    strokeLinecap="round"
                  />
                </svg>

                {/* Counter Digits */}
                <span className="text-6xl sm:text-8xl font-black text-white font-mono tracking-tight group-hover:scale-105 transition-transform">
                  {count}
                </span>

                <div className="flex items-center space-x-1 text-xs text-neutral-400 font-bold uppercase tracking-widest mt-1">
                  <span>Target: {targetCount}</span>
                  <span>•</span>
                  <span>{progressPercent}%</span>
                </div>

                <span className="text-[9px] text-neutral-500 font-black uppercase tracking-widest mt-3 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full">
                  TAP TO COUNT
                </span>
              </div>
            </div>

            {/* Target Presets Quick Selector */}
            <div className="space-y-2 pt-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 block text-center">
                SET TARGET LIMIT:
              </label>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {[33, 99, 100, 313, 1000].map((t) => (
                  <button
                    key={t}
                    onClick={() => { setTargetCount(t); setCount(0); }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border cursor-pointer ${
                      targetCount === t 
                        ? 'bg-white text-black border-white shadow-md' 
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
                <button
                  onClick={() => {
                    const custom = prompt('Enter custom target number (e.g. 500, 5000):', '500');
                    if (custom && !isNaN(parseInt(custom, 10))) {
                      setTargetCount(parseInt(custom, 10));
                      setCount(0);
                    }
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-white text-xs font-black uppercase tracking-wider text-neutral-300 cursor-pointer"
                >
                  Custom
                </button>
              </div>
            </div>

          </div>

          {/* Preset Zikr Library & Custom Zikr Creator */}
          <div className="bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-4">
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase tracking-wider text-white">
                  Dhikr & Tasbeeh Presets Library
                </h3>
                <p className="text-xs text-neutral-400">
                  Select authentic prophetic Azkar or create your own personalized tasbeeh.
                </p>
              </div>

              <button
                onClick={() => setIsAddingCustom(!isAddingCustom)}
                className="px-4 py-2 rounded-xl bg-white text-black font-black text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors flex items-center space-x-1.5 self-start sm:self-auto cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Custom Zikr</span>
              </button>
            </div>

            {/* Add Custom Zikr Form */}
            {isAddingCustom && (
              <form onSubmit={handleSaveCustomZikr} className="bg-black border border-neutral-700 p-5 rounded-2xl space-y-4 animate-fadeIn">
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-300 block">
                  CREATE NEW PERSONAL DHIKR
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-neutral-400 block mb-1">Zikr Name / Title</label>
                    <input
                      type="text"
                      value={newZikrName}
                      onChange={(e) => setNewZikrName(e.target.value)}
                      placeholder="e.g. Subhan Allahi wa bihamdihi"
                      required
                      className="w-full px-3.5 py-2.5 bg-[#141414] border border-neutral-700 rounded-xl text-xs text-white focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase text-neutral-400 block mb-1">Arabic Text (Optional)</label>
                    <input
                      type="text"
                      value={newZikrArabic}
                      onChange={(e) => setNewZikrArabic(e.target.value)}
                      placeholder="سُبْحَانَ اللَّهِ وَبِحَمْدِهِ"
                      className="w-full px-3.5 py-2.5 bg-[#141414] border border-neutral-700 rounded-xl text-xs text-white font-arabic focus:outline-none focus:border-white text-right"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-neutral-400 block mb-1">English/Urdu Meaning</label>
                    <input
                      type="text"
                      value={newZikrMeaning}
                      onChange={(e) => setNewZikrMeaning(e.target.value)}
                      placeholder="Glory be to Allah and His is the praise"
                      className="w-full px-3.5 py-2.5 bg-[#141414] border border-neutral-700 rounded-xl text-xs text-white focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase text-neutral-400 block mb-1">Default Target Count</label>
                    <input
                      type="number"
                      value={newZikrTarget}
                      onChange={(e) => setNewZikrTarget(e.target.value)}
                      placeholder="100"
                      min="1"
                      className="w-full px-3.5 py-2.5 bg-[#141414] border border-neutral-700 rounded-xl text-xs text-white font-mono focus:outline-none focus:border-white"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddingCustom(false)}
                    className="px-4 py-2 rounded-xl bg-neutral-800 text-neutral-300 text-xs font-bold uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-white text-black text-xs font-black uppercase tracking-wider"
                  >
                    Save Zikr Preset
                  </button>
                </div>
              </form>
            )}

            {/* Presets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {allPresets.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleSelectZikr(item)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative group ${
                    selectedZikr.id === item.id
                      ? 'bg-white text-black border-white shadow-xl'
                      : 'bg-black border-neutral-800 text-white hover:border-neutral-600'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-black uppercase tracking-widest ${
                        selectedZikr.id === item.id ? 'text-black/70' : 'text-neutral-400'
                      }`}>
                        Target: {item.defaultTarget}
                      </span>
                      {item.id.startsWith('custom_') && (
                        <button
                          onClick={(e) => handleDeleteCustomZikr(item.id, e)}
                          className="text-neutral-500 hover:text-rose-500 p-1"
                          title="Delete Custom Zikr"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <p className={`font-arabic text-lg text-right font-bold ${
                      selectedZikr.id === item.id ? 'text-black' : 'text-neutral-200'
                    }`}>
                      {item.arabic}
                    </p>
                    <h4 className="text-xs font-black uppercase tracking-wider">
                      {item.name}
                    </h4>
                    <p className={`text-[11px] line-clamp-2 ${
                      selectedZikr.id === item.id ? 'text-black/80' : 'text-neutral-400'
                    }`}>
                      {item.meaning}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider border-t border-neutral-800/40">
                    <span>{selectedZikr.id === item.id ? '● Active' : 'Select'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: VISUAL QIBLA COMPASS */}
      {activeTab === 'qibla' && (
        <div className="space-y-6">
          <VisualQiblaCompass standalone={true} />
        </div>
      )}

      {/* TAB 3: HISTORY & STATS */}
      {activeTab === 'history' && (
        <div className="bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
            <div>
              <h3 className="text-base sm:text-lg font-black uppercase tracking-wider text-white">
                Dhikr Session History
              </h3>
              <p className="text-xs text-neutral-400">
                Log of completed rounds and tasbeeh counts saved in your browser storage.
              </p>
            </div>
            {history.length > 0 && (
              <button
                onClick={() => {
                  if (confirm('Clear all tasbeeh history?')) {
                    setHistory([]);
                    localStorage.removeItem('noor_tasbeeh_history');
                  }
                }}
                className="px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-rose-400 hover:border-rose-500 font-bold uppercase"
              >
                Clear History
              </button>
            )}
          </div>

          {history.length > 0 ? (
            <div className="divide-y divide-neutral-800/60 max-h-96 overflow-y-auto pr-2">
              {history.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-black text-white uppercase tracking-wider">{item.name}</p>
                    <p className="text-[10px] text-neutral-400 font-mono">{item.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-black text-white">{item.count} counts</p>
                    <p className="text-[10px] text-neutral-400">Round #{item.rounds}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-xs text-neutral-500 uppercase tracking-widest">
              No recent Dhikr sessions recorded yet. Start counting in the Tasbeeh tab!
            </div>
          )}
        </div>
      )}

    </div>
  );
};
