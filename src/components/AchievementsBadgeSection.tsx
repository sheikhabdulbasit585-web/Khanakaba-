import React from 'react';
import { Award, Trophy, Star, CheckCircle2, Lock, Sparkles, Flame, BookOpen, ShieldCheck, Disc } from 'lucide-react';

interface BadgeItem {
  id: string;
  title: string;
  urduTitle: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  category: string;
}

export const AchievementsBadgeSection: React.FC = () => {
  const badges: BadgeItem[] = [
    {
      id: 'b1',
      title: 'Consistent Reader',
      urduTitle: 'متواتر قاری',
      description: 'Read Quran for 7 consecutive days with goal tracking.',
      icon: '📖',
      unlocked: true,
      progress: 7,
      maxProgress: 7,
      category: 'Quran Goals'
    },
    {
      id: 'b2',
      title: 'Early Bird Pray-er',
      urduTitle: 'نمازِ فجر کے پابند',
      description: 'Set alarm or complete Fajr prayer on time.',
      icon: '🌅',
      unlocked: true,
      progress: 1,
      maxProgress: 1,
      category: 'Prayer Alarms'
    },
    {
      id: 'b3',
      title: 'Tasbeeh Master',
      urduTitle: 'تسبیح ماسٹر',
      description: 'Complete 1,000 total Dhikr counts on the Digital Tasbeeh counter.',
      icon: '📿',
      unlocked: true,
      progress: 1000,
      maxProgress: 1000,
      category: 'Digital Tasbeeh'
    },
    {
      id: 'b4',
      title: 'Quiz Champion',
      urduTitle: 'کویض چیمپئن',
      description: 'Score 100% on 3 Islamic knowledge quizzes.',
      icon: '🏆',
      unlocked: false,
      progress: 2,
      maxProgress: 3,
      category: 'Islamic Quizzes'
    },
    {
      id: 'b5',
      title: 'Hadith Scholar',
      urduTitle: 'عالمِ حدیث',
      description: 'Explore 50 verified Hadiths across Sahih books.',
      icon: '📜',
      unlocked: true,
      progress: 50,
      maxProgress: 50,
      category: 'Hadith Collection'
    },
    {
      id: 'b6',
      title: 'Hisnul Muslim Guardian',
      urduTitle: 'حفظِ حصن المسلم',
      description: 'Bookmark and memorize 10 daily Duas from Hisnul Muslim.',
      icon: '🛡️',
      unlocked: true,
      progress: 10,
      maxProgress: 10,
      category: 'Hisnul Muslim'
    }
  ];

  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden space-y-6 text-white">
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-900/80 pb-6 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40">
            <Trophy className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-black text-white">Achievements & Badges System</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold uppercase">
                {unlockedCount} / {badges.length} Unlocked
              </span>
            </div>
            <p className="text-xs text-slate-400">Earn badges and milestone rewards as you engage with daily Islamic portals</p>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {badges.map((badge) => {
          const percent = Math.round((badge.progress / badge.maxProgress) * 100);
          return (
            <div
              key={badge.id}
              className={`p-5 rounded-3xl border transition-all flex flex-col justify-between space-y-4 shadow-xl ${
                badge.unlocked
                  ? 'bg-slate-950 border-amber-500/50 shadow-amber-500/5 hover:border-amber-400'
                  : 'bg-slate-950/60 border-slate-800 opacity-75'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-emerald-900 flex items-center justify-center text-3xl shadow-inner">
                  {badge.icon}
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  badge.unlocked
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}>
                  {badge.unlocked ? 'Unlocked 🎖️' : 'In Progress'}
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-white">{badge.title}</h4>
                </div>
                <p className="text-xs font-arabic font-bold text-amber-400">{badge.urduTitle}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{badge.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-900 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 font-semibold">{badge.category}</span>
                  <span className={badge.unlocked ? 'text-emerald-400 font-bold' : 'text-amber-300'}>
                    {badge.progress} / {badge.maxProgress} ({percent}%)
                  </span>
                </div>

                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      badge.unlocked ? 'bg-gradient-to-r from-amber-500 to-amber-300' : 'bg-emerald-600'
                    }`}
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
