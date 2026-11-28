import React, { useState } from 'react';
import { Video, Sparkles, Play, ExternalLink, Shield } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailService';

interface ZiyaratVideoItem {
  id: string;
  title: string;
  youtubeId: string;
  description: string;
  category: string;
}

export const ZiyaratChannelPortal: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const ziyaratVideos: ZiyaratVideoItem[] = [
    {
      id: 'v1',
      title: 'Blessed Ziyarat of Makkah & Madinah Al-Munawwarah (1)',
      youtubeId: 'AL0JLCnHtgk',
      description: 'Exclusive sacred tour of the holy sites in Makkah and Madinah with detailed Islamic history.',
      category: 'Ziyarat & Sacred Sites'
    },
    {
      id: 'v2',
      title: 'Sacred Islamic Heritage & Historical Places (2)',
      youtubeId: 'AH8T3ieG74Y',
      description: 'Journey through historical mosques, blessed mountains, and sacred landmarks of early Islam.',
      category: 'Islamic History'
    },
    {
      id: 'v3',
      title: 'Spiritual Reflections & Holy Sanctuary Documentary (3)',
      youtubeId: 'VOWd2Ep3IVg',
      description: 'Deep spiritual documentary showcasing the beauty, peace, and devotion of Masjid al-Haram and Masjid an-Nabawi.',
      category: 'Documentary & Tilawat'
    }
  ];

  const handleVideoSelect = (vid: ZiyaratVideoItem) => {
    setActiveVideo(vid.youtubeId);
    sendEmailNotification({
      subject: 'YouTube Ziyarat Video Watched',
      message: `User watched Ziyarat video: "${vid.title}" (YouTube ID: ${vid.youtubeId})`
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-5 py-2 rounded-full text-amber-300 text-xs font-bold">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>YouTube Ziyarat & Blessed Video Portal</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Sacred Ziyarat Video Channel</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Watch exclusive curated YouTube Ziyarat videos, historical documentaries, and spiritual tours of Makkah and Madinah.
        </p>
      </div>

      {/* Featured Video Player Modal / Active View if selected */}
      {activeVideo && (
        <div className="bg-slate-900 border border-amber-500/50 rounded-3xl overflow-hidden shadow-2xl p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Now Playing Selected Ziyarat Video</span>
            <button 
              onClick={() => setActiveVideo(null)}
              className="text-xs text-slate-400 hover:text-white px-3 py-1 rounded-lg bg-slate-950 border border-slate-800"
            >
              Close Player
            </button>
          </div>
          <div className="aspect-video w-full bg-black rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&mute=0&controls=1`}
              title="Ziyarat YouTube Video"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {ziyaratVideos.map((vid) => (
          <div 
            key={vid.id}
            className="bg-slate-900 border border-emerald-900/60 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-amber-500/50 transition-all"
          >
            <div>
              <div className="relative aspect-video bg-slate-950 overflow-hidden">
                <img
                  src={`https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <button
                    onClick={() => handleVideoSelect(vid)}
                    className="w-14 h-14 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/30 group-hover:scale-110 transition-transform"
                  >
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </button>
                </div>
                <div className="absolute top-3 left-3 bg-black/80 border border-amber-500/40 px-3 py-1 rounded-full text-[10px] font-bold text-amber-300">
                  {vid.category}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {vid.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {vid.description}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-800/80 mt-4">
              <button
                onClick={() => handleVideoSelect(vid)}
                className="px-4 py-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500 hover:text-slate-950 text-xs font-bold transition-all flex items-center space-x-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play Here</span>
              </button>

              <a
                href={`https://www.youtube.com/watch?v=${vid.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-400 hover:text-amber-300 flex items-center space-x-1 font-medium"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
