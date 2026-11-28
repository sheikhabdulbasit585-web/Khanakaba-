import React, { useState } from 'react';
import { Disc, RotateCcw, Volume2, Sparkles, Plus, History } from 'lucide-react';

export const DigitalTasbeehPortal: React.FC = () => {
  const [currentTasbeeh, setCurrentTasbeeh] = useState('SubhanAllah (سُبْحَانَ اللَّهِ)');
  const [count, setCount] = useState(0);
  const [targetCount, setTargetCount] = useState(33);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [history, setHistory] = useState<{ date: string; name: string; count: number }[]>([
    { date: '2026-11-07', name: 'Alhamdulillah', count: 100 },
    { date: '2026-11-06', name: 'SubhanAllah', count: 33 }
  ]);

  const tasbeehPresets = [
    'SubhanAllah (سُبْحَانَ اللَّهِ)',
    'Alhamdulillah (الْحَمْدُ لِلَّهِ)',
    'Allahu Akbar (اللَّهُ أَكْبَرُ)',
    'Astaghfirullah (أَسْتَغْفِرُ اللَّهَ)',
    'La ilaha illallah (لَا إِلَهَ إِلَّا اللَّهُ)',
    'Durood Sharif (اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ)'
  ];

  const handleIncrement = () => {
    setCount(prev => prev + 1);
    if (soundEnabled && navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const handleReset = () => {
    if (count > 0) {
      setHistory(prev => [
        { date: new Date().toISOString().split('T')[0], name: currentTasbeeh.split(' ')[0], count },
        ...prev
      ]);
    }
    setCount(0);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-emerald-950/80 border border-emerald-800/80 px-4 py-1.5 rounded-full text-emerald-300 text-xs font-bold">
          <Disc className="w-4 h-4 text-emerald-400 animate-spin" />
          <span>Modern Digital Tasbeeh Counter</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Digital Tasbeeh</h1>
        <p className="text-sm text-slate-300">
          Remember Allah anytime, anywhere with our interactive digital counter and Zikr history.
        </p>
      </div>

      {/* Preset Selector */}
      <div className="bg-slate-900 border border-emerald-950 p-6 rounded-3xl shadow-xl space-y-3">
        <label className="block text-xs font-bold text-amber-400 uppercase tracking-widest">Select Zikr / Tasbeeh</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {tasbeehPresets.map((preset) => (
            <button
              key={preset}
              onClick={() => {
                setCurrentTasbeeh(preset);
                setCount(0);
              }}
              className={`p-3 rounded-2xl text-xs font-bold border transition-all ${
                currentTasbeeh === preset
                  ? 'bg-emerald-800 text-amber-300 border-amber-500 shadow-lg'
                  : 'bg-slate-950 border-emerald-950 text-slate-300 hover:bg-slate-900'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Counter Box */}
      <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-950 border border-emerald-800/80 rounded-3xl p-8 sm:p-12 shadow-2xl text-center space-y-8 relative overflow-hidden">
        <div className="absolute top-6 right-6 flex items-center space-x-3">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2.5 rounded-xl border text-xs font-bold ${soundEnabled ? 'bg-emerald-800 border-emerald-600 text-white' : 'bg-slate-950 border-emerald-950 text-slate-500'}`}
          >
            <Volume2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleReset}
            className="p-2.5 rounded-xl bg-slate-950 border border-emerald-950 text-rose-400 hover:bg-rose-950/30"
            title="Reset Counter"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Current Zikr</span>
          <h2 className="text-xl sm:text-2xl font-bold text-white">{currentTasbeeh}</h2>
        </div>

        {/* Big Counter Display */}
        <div className="py-6">
          <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-slate-950 border-4 border-amber-500/40 mx-auto flex flex-col items-center justify-center shadow-2xl shadow-emerald-950">
            <span className="text-5xl sm:text-7xl font-extrabold text-amber-300 tracking-tight">{count}</span>
            <span className="text-xs text-slate-400 mt-1">Target: {targetCount}</span>
          </div>
        </div>

        {/* Big Tap Button */}
        <div className="flex justify-center">
          <button
            onClick={handleIncrement}
            className="w-full max-w-md py-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-amber-600 text-white font-extrabold text-xl shadow-2xl shadow-emerald-600/40 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center space-x-2"
          >
            <Plus className="w-6 h-6" />
            <span>TAP TO COUNT (ZIKR)</span>
          </button>
        </div>
      </div>

      {/* History Section */}
      <div className="bg-slate-900 border border-emerald-950 p-6 rounded-3xl shadow-xl space-y-4">
        <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
          <History className="w-4 h-4" />
          <span>Recent Zikr History</span>
        </div>
        <div className="space-y-2">
          {history.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-3.5 bg-slate-950 rounded-2xl border border-emerald-950 text-xs">
              <span className="font-bold text-white">{item.name}</span>
              <span className="text-emerald-400 font-extrabold">{item.count} counts</span>
              <span className="text-slate-500">{item.date}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
