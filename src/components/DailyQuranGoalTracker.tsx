import React, { useState, useEffect } from 'react';
import { BookOpen, Target, CheckCircle2, Plus, Minus, Award, Sparkles, Flame } from 'lucide-react';
import { logUserActivity } from '../utils/emailService';

interface QuranGoal {
  goalType: 'verses' | 'pages';
  targetValue: number;
  currentValue: number;
  streakDays: number;
  lastUpdatedDate: string;
}

export const DailyQuranGoalTracker: React.FC = () => {
  const [goal, setGoal] = useState<QuranGoal>(() => {
    const saved = localStorage.getItem('khana_kaba_reading_goal');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      goalType: 'verses',
      targetValue: 20,
      currentValue: 12,
      streakDays: 7,
      lastUpdatedDate: new Date().toDateString()
    };
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempTarget, setTempTarget] = useState(goal.targetValue);
  const [tempType, setTempType] = useState<'verses' | 'pages'>(goal.goalType);

  useEffect(() => {
    localStorage.setItem('khana_kaba_reading_goal', JSON.stringify(goal));
  }, [goal]);

  const percentage = Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));
  const isCompleted = goal.currentValue >= goal.targetValue;

  const handleIncrement = (amount: number) => {
    const newVal = Math.max(0, goal.currentValue + amount);
    const wasCompleted = goal.currentValue >= goal.targetValue;
    const nowCompleted = newVal >= goal.targetValue;

    let newStreak = goal.streakDays;
    if (!wasCompleted && nowCompleted) {
      newStreak += 1;
      logUserActivity('Quran Reading Goal Achieved!', `User completed daily goal of ${goal.targetValue} ${goal.goalType}!`);
    }

    setGoal(prev => ({
      ...prev,
      currentValue: newVal,
      streakDays: newStreak,
      lastUpdatedDate: new Date().toDateString()
    }));
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempTarget <= 0) return;
    setGoal(prev => ({
      ...prev,
      goalType: tempType,
      targetValue: tempTarget
    }));
    setIsEditing(false);
  };

  return (
    <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden space-y-6 text-white">
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-900/80 pb-6 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
            <Target className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-black text-white">Daily Quran Reading Goal</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold uppercase">
                {goal.streakDays} Day Streak 🔥
              </span>
            </div>
            <p className="text-xs text-slate-400">Set your daily recitation target and track your spiritual progress</p>
          </div>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/40 text-xs font-bold transition-all shadow-sm"
        >
          {isEditing ? 'Cancel' : 'Customize Goal'}
        </button>
      </div>

      {/* Editing Form */}
      {isEditing && (
        <form onSubmit={handleSaveGoal} className="bg-slate-950 p-6 rounded-2xl border border-emerald-900 space-y-4 relative z-10 animate-fadeIn">
          <h4 className="text-sm font-bold text-amber-400">Update Your Daily Recitation Target</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Goal Metric</label>
              <select
                value={tempType}
                onChange={(e) => setTempType(e.target.value as 'verses' | 'pages')}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-bold"
              >
                <option value="verses">Verses (Ayahs)</option>
                <option value="pages">Quran Pages</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Target Quantity Per Day</label>
              <input
                type="number"
                min={1}
                max={500}
                value={tempTarget}
                onChange={(e) => setTempTarget(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-bold"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold shadow-lg"
            >
              Save New Goal
            </button>
          </div>
        </form>
      )}

      {/* Progress Card & Bar */}
      <div className="space-y-4 relative z-10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-300 font-medium">
            Today's Progress: <strong className="text-amber-400">{goal.currentValue}</strong> / {goal.targetValue} {goal.goalType}
          </span>
          <span className="font-extrabold text-emerald-400">{percentage}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-4 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-emerald-900 shadow-inner">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-400 rounded-full transition-all duration-500 shadow-lg"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        {/* Quick Increment Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-400">Quick Add:</span>
            <button
              onClick={() => handleIncrement(1)}
              className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-emerald-950 text-emerald-300 border border-emerald-900 text-xs font-bold transition-all flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+1</span>
            </button>
            <button
              onClick={() => handleIncrement(5)}
              className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-emerald-950 text-emerald-300 border border-emerald-900 text-xs font-bold transition-all flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+5</span>
            </button>
            <button
              onClick={() => handleIncrement(10)}
              className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-emerald-950 text-emerald-300 border border-emerald-900 text-xs font-bold transition-all flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+10</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            {isCompleted ? (
              <div className="inline-flex items-center space-x-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1.5 rounded-xl text-xs font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Goal Completed Today! MashaAllah</span>
              </div>
            ) : (
              <div className="inline-flex items-center space-x-1.5 bg-amber-500/15 text-amber-300 border border-amber-500/30 px-3 py-1.5 rounded-xl text-xs font-bold">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Keep going for today's target!</span>
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};
