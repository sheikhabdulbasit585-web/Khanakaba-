import React, { useState, useMemo } from 'react';
import { DownloadItem, DownloadCategory, FileFormat } from '../types';
import { PORTAL_DOWNLOADS_LIST, DOWNLOAD_CATEGORIES } from '../data/downloadData';
import { DownloadModal } from '../components/DownloadModal';
import { executePortalDownload, DownloadProgress } from '../utils/downloadEngine';
import { 
  Download, Search, Filter, Sparkles, BookOpen, Heart, Disc, 
  Shield, History, Compass, Library, FileText, Trophy, MapPin, 
  Calendar, Clock, Volume2, Video, Image, GraduationCap, CheckCircle, 
  HardDrive, ArrowRight, Eye, Check, AlertCircle, QrCode
} from 'lucide-react';
import { QrCodeModal } from '../components/QrCodeModal';

interface DownloadSystemPortalProps {
  initialCategory?: DownloadCategory;
}

export const DownloadSystemPortal: React.FC<DownloadSystemPortalProps> = ({ initialCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');
  const [selectedFormat, setSelectedFormat] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItemForModal, setSelectedItemForModal] = useState<DownloadItem | null>(null);
  const [activeDownloadId, setActiveDownloadId] = useState<string | null>(null);
  const [downloadProgressMap, setDownloadProgressMap] = useState<{ [id: string]: DownloadProgress }>({});
  const [recentSuccessId, setRecentSuccessId] = useState<string | null>(null);
  const [showQrModal, setShowQrModal] = useState<boolean>(false);

  // Filtered Items
  const filteredItems = useMemo(() => {
    return PORTAL_DOWNLOADS_LIST.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesFormat = selectedFormat === 'All' || item.format === selectedFormat;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        item.title.toLowerCase().includes(q) ||
        item.urduTitle.includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.fileName.toLowerCase().includes(q) ||
        item.tags.some(t => t.toLowerCase().includes(q));

      return matchesCategory && matchesFormat && matchesSearch;
    });
  }, [selectedCategory, selectedFormat, searchQuery]);

  // Handle direct download from card
  const handleQuickDownload = async (item: DownloadItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeDownloadId) return;

    setActiveDownloadId(item.id);
    await executePortalDownload(item, (p) => {
      setDownloadProgressMap(prev => ({ ...prev, [item.id]: p }));
    });

    setActiveDownloadId(null);
    setRecentSuccessId(item.id);
    setTimeout(() => {
      setRecentSuccessId(null);
    }, 4000);
  };

  const getFormatBadgeStyle = (format: FileFormat) => {
    switch (format) {
      case 'PDF': return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'MP3': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'MP4': return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'JPG':
      case 'PNG': return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      default: return 'bg-slate-500/20 text-slate-300 border-slate-500/40';
    }
  };

  const getCategoryIcon = (category: DownloadCategory) => {
    switch (category) {
      case 'Holy Quran': return <BookOpen className="w-4 h-4 text-amber-400" />;
      case 'Hadith': return <BookOpen className="w-4 h-4 text-emerald-400" />;
      case 'Islamic Duas': return <Heart className="w-4 h-4 text-rose-400" />;
      case 'Daily Azkar': return <Disc className="w-4 h-4 text-emerald-300" />;
      case '99 Names of Allah': return <Sparkles className="w-4 h-4 text-amber-300" />;
      case 'Durood Shareef': return <Shield className="w-4 h-4 text-emerald-400" />;
      case 'Seerat-un-Nabi ﷺ': return <BookOpen className="w-4 h-4 text-amber-400" />;
      case 'Islamic History': return <History className="w-4 h-4 text-cyan-400" />;
      case 'Islamic Knowledge': return <Compass className="w-4 h-4 text-teal-400" />;
      case 'Islamic Books': return <Library className="w-4 h-4 text-amber-300" />;
      case 'Islamic Articles': return <FileText className="w-4 h-4 text-blue-400" />;
      case 'Islamic MCQs': return <Trophy className="w-4 h-4 text-amber-400" />;
      case 'Makkah & Madinah': return <MapPin className="w-4 h-4 text-rose-400" />;
      case 'Islamic Calendar': return <Calendar className="w-4 h-4 text-emerald-300" />;
      case 'Prayer Times': return <Clock className="w-4 h-4 text-cyan-300" />;
      case 'Islamic Audio': return <Volume2 className="w-4 h-4 text-emerald-400" />;
      case 'Islamic Videos': return <Video className="w-4 h-4 text-blue-400" />;
      case 'Islamic Wallpapers': return <Image className="w-4 h-4 text-amber-300" />;
      case 'Islamic Education': return <GraduationCap className="w-4 h-4 text-purple-400" />;
      default: return <FileText className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-28 space-y-12 animate-fadeIn">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-emerald-950/70 to-slate-950 border-b border-emerald-900/60 py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2.5 bg-slate-900/90 border border-amber-500/50 px-5 py-2 rounded-full text-amber-300 text-xs sm:text-sm font-bold shadow-xl backdrop-blur-md">
            <Download className="w-4 h-4 text-amber-400 animate-bounce" />
            <span>PROJECT TAGDEED – Official Portal Download Center</span>
            <span className="font-arabic text-amber-400 hidden sm:inline">• پروجیکٹ تجدید ڈاؤن لوڈ پورٹل</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Portal Download System
          </h1>

          <p className="text-2xl sm:text-3xl font-arabic text-amber-300 font-bold">
            مستند اسلامی کتب، قرآنی آڈیو، دعائیں، وال پیپرز اور پی ڈی ایف ڈاؤن لوڈز
          </p>

          <p className="max-w-3xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed">
            Access authorized, verified digital downloads across all 19 portal categories. Download high-resolution Mushafs, Hadith compendiums, Hisnul Muslim Duas, Asma-ul-Husna wallpapers, 100+ MCQs, Salah timetables, and crystal-clear Quranic recitations directly to your mobile or desktop device.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-4">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-emerald-800/60 backdrop-blur-md">
              <p className="text-2xl font-black text-amber-400">19</p>
              <p className="text-[11px] uppercase font-bold text-slate-300">Portal Categories</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-emerald-800/60 backdrop-blur-md">
              <p className="text-2xl font-black text-emerald-400">PDF • MP3</p>
              <p className="text-[11px] uppercase font-bold text-slate-300">MP4 • 4K JPG</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-emerald-800/60 backdrop-blur-md">
              <p className="text-2xl font-black text-cyan-400">100% Free</p>
              <p className="text-[11px] uppercase font-bold text-slate-300">Authorized License</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-emerald-800/60 backdrop-blur-md">
              <p className="text-2xl font-black text-amber-300">Mobile Ready</p>
              <p className="text-[11px] uppercase font-bold text-slate-300">Instant Download</p>
            </div>
          </div>

          {/* QR Code Action Button */}
          <div className="pt-4 flex justify-center">
            <button
              onClick={() => setShowQrModal(true)}
              className="flex items-center space-x-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 px-8 py-3.5 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-amber-500/25 transition-all transform hover:scale-105 cursor-pointer"
            >
              <QrCode className="w-5 h-5" />
              <span>Generate QR Code for Mobile APK Install</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Download Exploration Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Search & Format Filter Bar */}
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-emerald-800/80 shadow-2xl space-y-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-amber-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across 19 categories (e.g. Surah Yasin, Bukhari, Hisnul Muslim, 100+ MCQs, 4K Kaaba)..."
                className="w-full pl-12 pr-4 py-3 bg-slate-950 border border-emerald-800/80 rounded-2xl text-white text-sm focus:outline-none focus:border-amber-400 placeholder:text-slate-500 shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-3 text-xs text-slate-400 hover:text-white bg-slate-800 px-2 py-1 rounded-lg"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Format Filter Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              <span className="text-xs font-bold text-slate-400 mr-2 flex items-center space-x-1 shrink-0">
                <Filter className="w-3.5 h-3.5 text-amber-400" />
                <span>Format:</span>
              </span>
              {['All', 'PDF', 'MP3', 'MP4', 'JPG', 'PNG'].map(fmt => (
                <button
                  key={fmt}
                  onClick={() => setSelectedFormat(fmt)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    selectedFormat === fmt
                      ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-emerald-900/60'
                  }`}
                >
                  {fmt === 'All' ? 'All Formats' : fmt}
                </button>
              ))}
            </div>
          </div>

          {/* 19 Categories Scrollable / Grid Buttons */}
          <div className="pt-2 border-t border-emerald-950">
            <p className="text-[10px] uppercase font-bold text-amber-400 tracking-wider mb-2.5">
              Filter by Portal Category (19 Categories):
            </p>
            <div className="flex flex-wrap gap-2 max-h-44 overflow-y-auto pr-1">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  selectedCategory === 'All'
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 font-extrabold'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-emerald-900/60'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>All Categories ({PORTAL_DOWNLOADS_LIST.length})</span>
              </button>

              {DOWNLOAD_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 font-bold'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-emerald-900/60'
                  }`}
                >
                  {getCategoryIcon(cat.id)}
                  <span>{cat.label}</span>
                  <span className="text-[10px] text-amber-300/80">({cat.count})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Counter & Active Category Header */}
        <div className="flex items-center justify-between text-xs text-slate-400 px-2">
          <p>
            Showing <span className="font-bold text-amber-400">{filteredItems.length}</span> verified resources
            {selectedCategory !== 'All' && <span> in <span className="text-white font-semibold">"{selectedCategory}"</span></span>}
            {selectedFormat !== 'All' && <span> ({selectedFormat} files)</span>}
          </p>

          <span className="text-emerald-400 font-semibold flex items-center space-x-1">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Authorized for Offline Use</span>
          </span>
        </div>

        {/* Download Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/60 border border-emerald-900/60 rounded-3xl p-8 space-y-4">
            <AlertCircle className="w-12 h-12 text-amber-400 mx-auto" />
            <h3 className="text-xl font-bold text-white">No downloads found matching your criteria</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Try adjusting your search query, or reset the category and format filters to view all available resources.
            </p>
            <button
              onClick={() => { setSelectedCategory('All'); setSelectedFormat('All'); setSearchQuery(''); }}
              className="px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => {
              const currentProgress = downloadProgressMap[item.id];
              const isThisDownloading = activeDownloadId === item.id;
              const isJustDownloaded = recentSuccessId === item.id;

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedItemForModal(item)}
                  className="bg-slate-900 border border-emerald-900/70 hover:border-amber-500/70 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between space-y-5 cursor-pointer group hover:-translate-y-1 relative overflow-hidden"
                >
                  {/* Card Background Glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors"></div>

                  <div className="space-y-3.5 relative z-10">
                    {/* Top Row: Category + Format Badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1.5 text-xs font-semibold text-emerald-400">
                        {getCategoryIcon(item.category)}
                        <span className="truncate max-w-[140px] sm:max-w-[180px]">{item.category}</span>
                      </div>

                      <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold border uppercase tracking-wider ${getFormatBadgeStyle(item.format)}`}>
                        {item.format} • {item.fileSize}
                      </span>
                    </div>

                    {/* Image Thumbnail if available */}
                    {item.thumbnailUrl && (
                      <div className="h-36 rounded-2xl overflow-hidden border border-emerald-950 relative">
                        <img 
                          src={item.thumbnailUrl} 
                          alt={item.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/75 text-[10px] text-amber-300 font-bold backdrop-blur-md">
                          4K HD
                        </div>
                      </div>
                    )}

                    {/* Titles */}
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm font-arabic text-amber-400/80 leading-relaxed text-right line-clamp-1">
                        {item.urduTitle}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Source & Downloads Stats */}
                    <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-emerald-950/80">
                      <span className="truncate max-w-[170px]" title={item.authorizedSource}>
                        {item.authorizedSource}
                      </span>
                      <span className="font-mono text-emerald-400 shrink-0">
                        {item.downloadsCount.toLocaleString()} dl
                      </span>
                    </div>
                  </div>

                  {/* Card Bottom: Quick Download Button */}
                  <div className="pt-2 relative z-10 space-y-2">
                    {/* Animated In-Card Progress Bar if Downloading */}
                    {isThisDownloading && currentProgress && (
                      <div className="space-y-1 animate-fadeIn">
                        <div className="flex items-center justify-between text-[10px] font-bold">
                          <span className="text-amber-300">{currentProgress.statusText}</span>
                          <span className="font-mono text-white">{currentProgress.progress}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-950 overflow-hidden border border-emerald-900">
                          <div 
                            className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-300"
                            style={{ width: `${currentProgress.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}

                    {isJustDownloaded && (
                      <div className="p-2 rounded-xl bg-emerald-950 border border-emerald-500 text-emerald-300 text-xs flex items-center space-x-1.5 animate-fadeIn">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="font-bold">Downloaded Successfully!</span>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedItemForModal(item);
                        }}
                        className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-xs font-semibold flex items-center space-x-1"
                        title="View Details & Preview"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>

                      <button
                        onClick={(e) => handleQuickDownload(item, e)}
                        disabled={isThisDownloading}
                        className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-md ${
                          isThisDownloading
                            ? 'bg-amber-600/60 text-slate-300 cursor-not-allowed'
                            : isJustDownloaded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-amber-500/20 group-hover:scale-[1.02]'
                        }`}
                      >
                        <Download className={`w-4 h-4 ${isThisDownloading ? 'animate-bounce' : ''}`} />
                        <span>
                          {isThisDownloading ? 'Downloading...' : isJustDownloaded ? 'Downloaded ✓' : `Download ${item.format}`}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Educational Notice Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border border-emerald-800/80 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-widest">
              <Shield className="w-4 h-4 text-amber-400" />
              <span>Authentic Islamic Knowledge Trust</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Authorized Digital Distribution for All Believers
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              All PDF manuscripts, recitation audio files, and wallpapers provided by PROJECT TAGDEED are completely free of charge and verified against classical Islamic standards. Feel free to download, study offline, print for mosques and classrooms, and share with family.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={() => { setSelectedCategory('Holy Quran'); setSelectedFormat('PDF'); window.scrollTo({ top: 300, behavior: 'smooth' }); }}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
            >
              Quran Downloads
            </button>
            <button
              onClick={() => { setSelectedCategory('Islamic MCQs'); setSelectedFormat('PDF'); window.scrollTo({ top: 300, behavior: 'smooth' }); }}
              className="px-6 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider border border-emerald-600 transition-all"
            >
              100+ MCQs PDF
            </button>
          </div>
        </div>

      </div>

      {/* Universal Download Modal */}
      <DownloadModal
        item={selectedItemForModal}
        isOpen={!!selectedItemForModal}
        onClose={() => setSelectedItemForModal(null)}
      />

      {/* QR Code Modal for Mobile APK Install */}
      <QrCodeModal
        isOpen={showQrModal}
        onClose={() => setShowQrModal(false)}
      />
    </div>
  );
};
