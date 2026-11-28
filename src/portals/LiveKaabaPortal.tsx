import React from 'react';
import { Video, Radio, Sparkles, MapPin, Volume2 } from 'lucide-react';

export const LiveKaabaPortal: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-rose-950/80 border border-rose-800/80 px-4 py-1.5 rounded-full text-rose-300 text-xs font-bold">
          <Radio className="w-4 h-4 text-rose-400 animate-pulse" />
          <span>Live 24/7 Broadcast from Makkah Al-Mukarramah</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Experience the Holy Kaaba Live</h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed px-2">
          Connect your heart with the House of Allah. Watch live Tawaf, prayers from Masjid al-Haram, and listen to tilawat by the Imams of Haram with full audio.
        </p>
      </div>

      {/* Main Live YouTube Embed (Volume On / mute=0) */}
      <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl overflow-hidden shadow-2xl">
        <div className="relative aspect-video bg-slate-950 flex items-center justify-center">
          <iframe 
            src="https://www.youtube.com/embed/OO4iiLGuA00?autoplay=1&mute=0&enablejsapi=1&controls=1" 
            title="Makkah Al-Mukarramah Live - Kaaba Sharif"
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="p-4 sm:p-6 bg-slate-900/90 flex flex-col sm:flex-row items-center justify-between border-t border-emerald-950 gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Volume2 className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-rose-400 uppercase tracking-widest flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
                <span>LIVE KAABA STREAM (SOUND ON)</span>
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">Makkah Live 24/7 - Masjid al-Haram</h3>
          </div>
          <a
            href="https://youtu.be/OO4iiLGuA00"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30 flex items-center space-x-2 w-full sm:w-auto justify-center"
          >
            <Video className="w-4 h-4" />
            <span>Open on YouTube</span>
          </a>
        </div>
      </div>

      {/* Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        <div className="bg-slate-900 border border-emerald-950 p-6 rounded-3xl space-y-3 shadow-xl">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Mataf & Tawaf</h3>
          <p className="text-xs text-slate-300">
            The white circular area surrounding the Kaaba where pilgrims perform Tawaf (circumambulation) day and night.
          </p>
        </div>

        <div className="bg-slate-900 border border-emerald-950 p-6 rounded-3xl space-y-3 shadow-xl">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Masjid al-Haram</h3>
          <p className="text-xs text-slate-300">
            The largest mosque in Islam, encompassing the Holy Kaaba, Zamzam well, Maqam Ibrahim, and Safa & Marwa hills.
          </p>
        </div>

        <div className="bg-slate-900 border border-emerald-950 p-6 rounded-3xl space-y-3 shadow-xl">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
            <Radio className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Imam Haram Tilawat</h3>
          <p className="text-xs text-slate-300">
            Listen to soulful Quran recitations led by the venerable Imams of Haram during daily prayers.
          </p>
        </div>
      </div>

    </div>
  );
};
