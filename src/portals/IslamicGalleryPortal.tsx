import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem, DownloadItem } from '../types';
import { Image as ImageIcon, Search, ZoomIn, X, Download, Sparkles } from 'lucide-react';
import { PORTAL_DOWNLOADS_LIST } from '../data/downloadData';
import { DownloadModal } from '../components/DownloadModal';

export const IslamicGalleryPortal: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);
  const [selectedGalleryDownload, setSelectedGalleryDownload] = useState<DownloadItem | null>(null);

  const categories = ['All', 'Kaaba', 'Masjid al-Haram', 'Masjid an-Nabawi', 'Makkah', 'Madinah', 'Calligraphy', 'Architecture'];

  const filteredItems = GALLERY_ITEMS.filter(item => 
    selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-purple-950/80 border border-purple-800/80 px-4 py-1.5 rounded-full text-purple-300 text-xs font-bold">
          <ImageIcon className="w-4 h-4 text-purple-400" />
          <span>Sacred Visual Heritage</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Islamic Gallery Portal</h1>
        <p className="text-sm text-slate-300">
          Explore high-resolution photography of the Holy Kaaba, Masjid al-Haram, Masjid an-Nabawi, and Islamic architecture.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-emerald-950'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setLightboxImage(item)}
            className="bg-slate-900 border border-emerald-950 rounded-3xl overflow-hidden shadow-xl hover:border-emerald-700 transition-all cursor-pointer group"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
              <span className="absolute top-3 left-3 bg-slate-950/80 border border-emerald-900 text-amber-400 text-[10px] font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                {item.category}
              </span>
              <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-slate-950/80 border border-emerald-900 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div className="p-5 space-y-1">
              <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">{item.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-2">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4">
          <div className="bg-slate-900 border border-emerald-800 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/80 border border-emerald-900 text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-video bg-slate-950 flex items-center justify-center">
              <img src={lightboxImage.imageUrl} alt={lightboxImage.title} className="w-full h-full object-contain" />
            </div>
            <div className="p-6 space-y-2 bg-slate-900">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">{lightboxImage.category}</span>
              <h3 className="text-lg font-bold text-white">{lightboxImage.title}</h3>
              <p className="text-xs text-slate-300">{lightboxImage.description}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
