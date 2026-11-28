import React from 'react';
import { Video, Radio, Sparkles, MapPin, Volume2 } from 'lucide-react';

export const LiveMadinahPortal: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-emerald-950/80 border border-emerald-800/80 px-4 py-1.5 rounded-full text-emerald-300 text-xs font-bold">
          <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>Live 24/7 Broadcast from Madinah Al-Munawwarah</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Masjid an-Nabawi Live</h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed px-2">
          Experience the serene atmosphere of the Prophet’s Mosque ﷺ and the Green Dome with full audio.
        </p>
      </div>

      {/* Main Live YouTube Embed (Volume On / mute=0) - using user provided video kw3Z_XopFMg */}
      <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl overflow-hidden shadow-2xl">
        <div className="relative aspect-video bg-slate-950 flex items-center justify-center">
          <iframe 
            src="https://www.youtube.com/embed/kw3Z_XopFMg?autoplay=1&mute=0&enablejsapi=1&controls=1" 
            title="Masjid an-Nabawi Live"
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="p-4 sm:p-6 bg-slate-900/90 flex flex-col sm:flex-row items-center justify-between border-t border-emerald-950 gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Volume2 className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Authorized Feed (Sound On)</span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">Al-Sunnah Al-Nabawiyah TV - Madinah Live Stream</h3>
          </div>
          <a
            href="https://www.youtube.com/watch?v=kw3Z_XopFMg"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center space-x-2 w-full sm:w-auto justify-center"
          >
            <Video className="w-4 h-4" />
            <span>Open on YouTube</span>
          </a>
        </div>
      </div>

    </div>
  );
};
