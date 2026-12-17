import React, { useState } from 'react';
import { PortalId } from '../types';
import { Video, Play, Sparkles, Search, ArrowRight, X, ExternalLink, Film, Award } from 'lucide-react';

interface IslamicMediaCollectionPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

interface MediaVideo {
  id: string;
  title: string;
  urduTitle: string;
  category: 'Kids Islamic' | 'Prophet Stories' | 'Quran Learning' | 'Islamic Nasheed & Morals';
  youtubeId: string;
  duration: string;
  description: string;
}

export const IslamicMediaCollectionPortal: React.FC<IslamicMediaCollectionPortalProps> = ({ setCurrentPortal }) => {
  const [activeVideo, setActiveVideo] = useState<MediaVideo | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const mediaVideos: MediaVideo[] = [
    {
      id: 'vid-1',
      title: 'Kids Islamic Educational Video #1',
      urduTitle: 'بچوں کے لیے اسلامی تعلیمی ویڈیو ১',
      category: 'Kids Islamic',
      youtubeId: '6a3AZVyVMXw',
      duration: '15:20',
      description: 'Engaging Islamic educational cartoon and learning session designed specially for children to learn good manners (Akhlaq) and daily Duas.'
    },
    {
      id: 'vid-2',
      title: 'Kids Islamic Educational Video #2',
      urduTitle: 'بچوں کے لیے اسلامی تعلیمی ویڈیو ২',
      category: 'Kids Islamic',
      youtubeId: '99hp62Yrc7Y',
      duration: '12:45',
      description: 'Beautiful animated lessons on Islamic values, pillars of Islam, and beautiful prophetic stories for kids.'
    },
    {
      id: 'vid-3',
      title: 'Prophet Stories & Moral Lessons #3',
      urduTitle: 'قصص الانبیاء اور اخباری سبق ۳',
      category: 'Prophet Stories',
      youtubeId: 'oRpPeoEGMJI',
      duration: '18:10',
      description: 'Inspirational stories of the Prophets (Qisas al-Anbiya) narrated in an engaging and child-friendly manner.'
    },
    {
      id: 'vid-4',
      title: 'Quran & Arabic Learning for Kids #4',
      urduTitle: 'قرآن اور عربی سیکھیں ۴',
      category: 'Quran Learning',
      youtubeId: 'lHq3FdMp-II',
      duration: '20:00',
      description: 'Fun and interactive Arabic alphabet, Tajweed basics, and short Surah memorization for children.'
    },
    {
      id: 'vid-5',
      title: 'Islamic Educational Media #5',
      urduTitle: 'اسلامی تعلیمی میڈیا ۵',
      category: 'Kids Islamic',
      youtubeId: 'ga5iG7zTaFo',
      duration: '14:30',
      description: 'Educational documentary and animated stories explaining the greatness of Allah and Islamic history.'
    },
    {
      id: 'vid-6',
      title: 'Islamic Educational Media #6',
      urduTitle: 'اسلامی تعلیمی میڈیا ۶',
      category: 'Islamic Nasheed & Morals',
      youtubeId: 's25DhEZY918',
      duration: '10:15',
      description: 'Soothing Islamic nasheeds and moral character building stories for young minds.'
    },
    {
      id: 'vid-7',
      title: 'Islamic Educational Media #7',
      urduTitle: 'اسلامی تعلیمی میڈیا ۷',
      category: 'Kids Islamic',
      youtubeId: 'UcSmxzix74U',
      duration: '16:50',
      description: 'Interactive lessons on Salah (Prayer), Wudu (Ablution), and Islamic etiquettes.'
    },
    {
      id: 'vid-8',
      title: 'Islamic Educational Media #8',
      urduTitle: 'اسلامی تعلیمی میڈیا ۸',
      category: 'Prophet Stories',
      youtubeId: 'P-kS82j5_Gk',
      duration: '22:15',
      description: 'Detailed stories of the Sahabah (Companions of Prophet Muhammad ﷺ) and their exemplary courage.'
    },
    {
      id: 'vid-9',
      title: 'Islamic Educational Media #9',
      urduTitle: 'اسلامی تعلیمی میڈیا ۹',
      category: 'Quran Learning',
      youtubeId: 'dsg1lel416E',
      duration: '19:40',
      description: 'Word-by-word Quran recitation practice and translation understanding for children.'
    },
    {
      id: 'vid-10',
      title: 'Islamic Educational Media #10',
      urduTitle: 'اسلامی تعلیمی میڈیا ۱۰',
      category: 'Kids Islamic',
      youtubeId: '1EV5kS9x8Y8',
      duration: '25:00',
      description: 'Comprehensive Islamic kids media collection covering morals, history, Duas, and manners.'
    }
  ];

  const filteredVideos = mediaVideos.filter(v => {
    const matchesCat = selectedCategory === 'All' || v.category === selectedCategory;
    const matchesQuery = !searchQuery.trim() || 
      v.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      v.urduTitle.includes(searchQuery) ||
      v.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn font-sans text-white">
      
      {/* Portal Header */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-[#0a120e] to-amber-950/60 border border-emerald-500/40 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-4 max-w-2xl relative z-10">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/25 border border-emerald-500/50 px-4 py-1.5 rounded-full text-emerald-300 text-xs font-black uppercase tracking-widest shadow-lg">
            <Film className="w-4 h-4 text-emerald-400" />
            <span>PORTAL #05 // OFFICIAL 14TH PORTAL</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-white to-amber-300 font-sans">
            𝑳𝑰𝑽𝑬 𝑰𝑺𝑳𝑨𝑴𝑰𝑪 𝑴𝑬𝑫𝑰𝑨 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵
          </h1>

          <p className="text-sm sm:text-base text-neutral-300 font-medium leading-relaxed">
            Kids Islamic Videos & Educational Media Library. Watch verified long-form Islamic children cartoons, Quran lessons, and Prophet stories directly on the website.
          </p>
        </div>

        <div className="shrink-0 relative z-10 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={() => {
              const first = mediaVideos[0];
              if (first) setActiveVideo(first);
            }}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-xl shadow-emerald-500/30 transition-all cursor-pointer transform hover:-translate-y-1"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Watch Featured Video</span>
          </button>
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="bg-[#0d0d0d] border border-neutral-800 p-6 rounded-2xl shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH KIDS ISLAMIC VIDEOS..."
              className="w-full pl-10 pr-4 py-3 bg-black border border-neutral-700 rounded-xl text-xs font-bold text-white placeholder-neutral-500 uppercase tracking-wider focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 no-scrollbar text-xs">
            {['All', 'Kids Islamic', 'Prophet Stories', 'Quran Learning', 'Islamic Nasheed & Morals'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat 
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 font-black' 
                    : 'bg-black text-neutral-400 hover:text-white border border-neutral-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Video Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video, idx) => (
          <div
            key={video.id}
            onClick={() => setActiveVideo(video)}
            className="border border-neutral-800 hover:border-emerald-500 rounded-2xl bg-[#0d0d0d] overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-emerald-500/20 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
          >
            {/* Thumbnail Header */}
            <div className="relative aspect-video bg-neutral-900 overflow-hidden">
              <img
                src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/80 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold text-white border border-neutral-700">
                {video.duration}
              </div>
              <div className="absolute top-2 left-2 bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                {video.category}
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-bold text-neutral-400">
                  VID #{idx + 1} // YOUTUBE PLAYBACK
                </span>
                <h3 className="text-base font-black text-white group-hover:text-emerald-400 transition-colors uppercase leading-snug">
                  {video.title}
                </h3>
                <p className="text-xs text-neutral-400 font-arabic">
                  {video.urduTitle}
                </p>
                <p className="text-xs text-neutral-400 leading-relaxed font-light line-clamp-2">
                  {video.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs font-bold">
                <span className="text-emerald-400 flex items-center space-x-1.5 uppercase tracking-wider text-[11px] font-black group-hover:translate-x-1 transition-transform">
                  <span>Watch Video Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredVideos.length === 0 && (
        <div className="py-20 text-center bg-[#0d0d0d] rounded-2xl border border-neutral-800 text-neutral-400 text-xs uppercase tracking-widest">
          No Islamic media videos found matching your search.
        </div>
      )}

      {/* Video Player Modal (Plays directly on website) */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="bg-[#0e0e0e] border border-neutral-700 rounded-3xl max-w-4xl w-full flex flex-col shadow-2xl overflow-hidden">
            
            <div className="p-6 border-b border-neutral-800 flex items-center justify-between bg-[#141414]">
              <div>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                  ISLAMIC MEDIA COLLECTION // {activeVideo.category}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-wide mt-0.5">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="w-10 h-10 rounded-xl bg-neutral-800 hover:bg-white hover:text-black text-neutral-300 flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Embedded YouTube Iframe for website playback */}
            <div className="relative aspect-video bg-black w-full">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-6 bg-[#141414] border-t border-neutral-800 space-y-3">
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {activeVideo.description}
              </p>
              <div className="flex items-center justify-between pt-2 text-xs text-neutral-400">
                <span>Duration: {activeVideo.duration}</span>
                <a
                  href={`https://youtu.be/${activeVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline flex items-center space-x-1 font-bold uppercase tracking-wider text-[11px]"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
