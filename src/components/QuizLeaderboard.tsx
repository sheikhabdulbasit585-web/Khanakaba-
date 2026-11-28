import React, { useState, useEffect } from 'react';
import { Trophy, Award, Crown, Medal, User } from 'lucide-react';

interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  correctAnswers: number;
  badge: string;
}

const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { id: '1', name: 'Anonymous Learner (Makkah)', points: 1450, correctAnswers: 145, badge: 'Hafiz of Knowledge' },
  { id: '2', name: 'Anonymous Scholar (Madinah)', points: 1320, correctAnswers: 132, badge: 'Seeking Wisdom' },
  { id: '3', name: 'Anonymous Seeker (Riyadh)', points: 1180, correctAnswers: 118, badge: 'Dedicated Student' },
  { id: '4', name: 'Anonymous Devotee (London)', points: 950, correctAnswers: 95, badge: 'Steadfast' },
  { id: '5', name: 'Anonymous Brother (Dubai)', points: 890, correctAnswers: 89, badge: 'Active Learner' },
  { id: '6', name: 'Anonymous Sister (Cairo)', points: 760, correctAnswers: 76, badge: 'Rising Star' },
];

export const QuizLeaderboard: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [userPoints, setUserPoints] = useState<number>(0);

  useEffect(() => {
    try {
      const savedPoints = parseInt(localStorage.getItem('noor_total_quiz_points') || '0', 10);
      setUserPoints(savedPoints);

      const stored = localStorage.getItem('noor_global_leaderboard');
      let entries: LeaderboardEntry[] = stored ? JSON.parse(stored) : INITIAL_LEADERBOARD;

      // Update or add current anonymous user
      const currentUserEntryIndex = entries.findIndex(e => e.id === 'current_user');
      if (currentUserEntryIndex >= 0) {
        entries[currentUserEntryIndex].points = savedPoints;
        entries[currentUserEntryIndex].correctAnswers = Math.round(savedPoints / 10);
      } else if (savedPoints > 0) {
        entries.push({
          id: 'current_user',
          name: 'You (Anonymous Learner)',
          points: savedPoints,
          correctAnswers: Math.round(savedPoints / 10),
          badge: 'Current Challenger'
        });
      }

      entries.sort((a, b) => b.points - a.points);
      setLeaderboard(entries);
      localStorage.setItem('noor_global_leaderboard', JSON.stringify(entries));
    } catch (e) {
      setLeaderboard(INITIAL_LEADERBOARD);
    }
  }, []);

  return (
    <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
      
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Global Anonymous Top Learners</h3>
            <p className="text-[10px] text-amber-400">Ranked by total accumulated Islamic quiz points</p>
          </div>
        </div>

        <div className="bg-slate-950 px-4 py-2 rounded-xl border border-emerald-900 text-xs font-bold text-amber-300">
          Your Score: {userPoints} Points
        </div>
      </div>

      <div className="space-y-3">
        {leaderboard.map((entry, idx) => {
          let rankIcon = <span className="w-6 text-center font-bold text-slate-400">{idx + 1}</span>;
          if (idx === 0) rankIcon = <Crown className="w-5 h-5 text-amber-400 shrink-0" />;
          else if (idx === 1) rankIcon = <Medal className="w-5 h-5 text-slate-300 shrink-0" />;
          else if (idx === 2) rankIcon = <Award className="w-5 h-5 text-amber-600 shrink-0" />;

          const isCurrentUser = entry.id === 'current_user';

          return (
            <div 
              key={entry.id}
              className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
                isCurrentUser 
                  ? 'bg-amber-500/10 border-amber-500/50 shadow-lg' 
                  : 'bg-slate-950 border-emerald-950 hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-8">
                  {rankIcon}
                </div>
                <div>
                  <h4 className={`text-xs sm:text-sm font-bold ${isCurrentUser ? 'text-amber-300' : 'text-white'}`}>
                    {entry.name} {isCurrentUser && '(You)'}
                  </h4>
                  <p className="text-[10px] text-slate-400">{entry.badge}</p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-sm font-extrabold text-amber-400">{entry.points} Pts</span>
                <p className="text-[10px] text-slate-400">{entry.correctAnswers} Correct</p>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
