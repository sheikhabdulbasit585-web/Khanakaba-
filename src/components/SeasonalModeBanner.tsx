import React, { useState, useEffect } from 'react';
import { Calendar, Sparkles, Moon, Sun, Compass, BookOpen } from 'lucide-react';

export type SeasonType = 'auto' | 'ramadan' | 'hajj' | 'standard';

interface SeasonalModeBannerProps {
  currentSeason: SeasonType;
  setSeason: (season: SeasonType) => void;
}

export const SeasonalModeBanner: React.FC<SeasonalModeBannerProps> = ({ currentSeason, setSeason }) => {
  useEffect(() => {
    const savedSeason = (localStorage.getItem('noor_seasonal_mode') as SeasonType) || 'auto';
    setSeason(savedSeason);
  }, []);

  const handleSeasonChange = (newSeason: SeasonType) => {
    setSeason(newSeason);
    localStorage.setItem('noor_seasonal_mode', newSeason);
  };

  const activeSeason = currentSeason === 'auto' ? 'ramadan' : currentSeason;

  const seasonDetails = {
    ramadan: {
      title: 'Blessed Ramadan Mubarak Schedule & Guide',
      badge: 'Ramadan Special',
      description: 'Daily Taraweeh timings from Masjid al-Haram, Suhoor & Iftar countdowns, and Quran completion schedules.',
      icon: <Moon className="w-5 h-5 text-amber-400" />
    },
    hajj: {
      title: 'Hajj & Umrah Spiritual Guide',
      badge: 'Dhul Hijjah / Hajj Season',
      description: 'Step-by-step Manasik e Hajj, Tawaf guides, Arafat prayers, and Makkah & Madinah Ziyarat itineraries.',
      icon: <Compass className="w-5 h-5 text-emerald-400" />
    },
    standard: {
      title: 'ISLAM IS ONE General Spiritual Schedule',
      badge: 'Standard Season',
      description: 'Daily prayer times, Holy Quran Tilawat, 10,000 Hadiths, and Digital Tasbeeh.',
      icon: <Sun className="w-5 h-5 text-amber-400" />
    }
  };

  const currentDetail = seasonDetails[activeSeason] || seasonDetails.ramadan;

  return (
    <div className="bg-gradient-to-r from-slate-900 via-emerald-950/60 to-slate-900 border-b border-amber-500/30 py-3 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        <div className="flex items-center space-x-3 text-left">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
            {currentDetail.icon}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] bg-amber-500 text-black px-2 py-0.5 rounded font-extrabold uppercase">
                {currentDetail.badge}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-white">{currentDetail.title}</h4>
            </div>
            <p className="text-[11px] text-slate-300 hidden sm:block">{currentDetail.description}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-emerald-900">
          <Calendar className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-[11px] text-slate-400 font-semibold">Seasonal Mode:</span>
          <select
            value={currentSeason}
            onChange={(e) => handleSeasonChange(e.target.value as SeasonType)}
            className="bg-slate-900 text-amber-300 text-xs font-bold px-2.5 py-1 rounded-lg border border-emerald-800 focus:outline-none"
          >
            <option value="auto">Auto (Hijri Calendar)</option>
            <option value="ramadan">Ramadan Mubarak</option>
            <option value="hajj">Hajj & Umrah</option>
            <option value="standard">Standard Schedule</option>
          </select>
        </div>

      </div>
    </div>
  );
};
