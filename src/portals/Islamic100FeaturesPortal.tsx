import React, { useState, useMemo } from 'react';
import { PortalId, DownloadItem } from '../types';
import { ISLAMIC_100_CATEGORIES, ISLAMIC_100_FEATURES_LIST, IslamicFeatureItem } from '../data/islamic100FeaturesData';
import { DownloadModal } from '../components/DownloadModal';
import { 
  BookOpen, Sparkles, Search, Filter, Bookmark, Share2, Copy, Check, 
  ArrowRight, Download, ShieldCheck, Heart, RefreshCw, Printer, Star 
} from 'lucide-react';
import { logUserActivity, sendEmailNotification } from '../utils/emailService';

interface Islamic100FeaturesPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const Islamic100FeaturesPortal: React.FC<Islamic100FeaturesPortalProps> = ({ setCurrentPortal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'all' | 'bookmarked'>('all');
  const [selectedFeature, setSelectedFeature] = useState<IslamicFeatureItem | null>(null);
  const [downloadModalItem, setDownloadModalItem] = useState<DownloadItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Bookmarks state
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('khana_kaba_100_bookmarks');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return ['feat_1', 'feat_16', 'feat_37'];
  });

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    let updated: string[];
    if (bookmarkedIds.includes(id)) {
      updated = bookmarkedIds.filter(i => i !== id);
    } else {
      updated = [...bookmarkedIds, id];
    }
    setBookmarkedIds(updated);
    localStorage.setItem('khana_kaba_100_bookmarks', JSON.stringify(updated));
  };

  const handleCopyFeature = (item: IslamicFeatureItem) => {
    const text = `*${item.title} (${item.urduTitle})*\n\n${item.arabicText ? item.arabicText + '\n\n' : ''}*Urdu:* ${item.urduDesc}\n*English:* ${item.englishDesc}\n*Reference:* ${item.reference}\n\nShared via ISLAM IS ONE - 100+ Islamic Content Features Portal`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleDownloadPdf = (item: IslamicFeatureItem) => {
    const downloadItem: DownloadItem = {
      id: item.id,
      category: 'Islamic Knowledge',
      title: item.title,
      urduTitle: item.urduTitle,
      description: `${item.urduDesc}\n\nReference: ${item.reference}\nSignificance: ${item.significance}`,
      fileName: `${item.title.replace(/[^a-zA-Z0-9]/g, '_')}_Islamic_Knowledge.pdf`,
      format: 'PDF',
      fileSize: '1.2 MB',
      downloadsCount: 3150,
      authorizedSource: 'ISLAM IS ONE 100+ Islamic Encyclopedia',
      fileType: 'pdf-document',
      tags: ['Islamic Features', item.categoryUrdu, 'Knowledge']
    };
    setDownloadModalItem(downloadItem);
    logUserActivity('100+ Feature Download Requested', `User requested PDF for feature: "${item.title}"`);
    sendEmailNotification({
      subject: '100+ Islamic Content Feature Download Request',
      message: `User downloaded authorized PDF for feature: "${item.title}" (${item.urduTitle}). Logged successfully to sheikhabdulbasit585@gmail.com`
    });
  };

  const filteredFeatures = useMemo(() => {
    return ISLAMIC_100_FEATURES_LIST.filter(item => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q ||
        item.title.toLowerCase().includes(q) ||
        item.urduTitle.includes(q) ||
        item.urduDesc.toLowerCase().includes(q) ||
        item.englishDesc.toLowerCase().includes(q) ||
        item.reference.toLowerCase().includes(q);

      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesTab = activeTab === 'all' || bookmarkedIds.includes(item.id);

      return matchesSearch && matchesCat && matchesTab;
    });
  }, [searchQuery, selectedCategory, activeTab, bookmarkedIds]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-32 animate-fadeIn">
      
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 border-b border-blue-900/80 py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2.5 bg-slate-900/90 border border-amber-500/50 px-6 py-2 rounded-full text-amber-300 text-xs sm:text-sm font-bold shadow-2xl backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>100+ Islamic Content Features & Encyclopedia</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-wide font-sans">
            100+ اسلامی فیچرز اور انسائیکلوپیڈیا
          </h1>

          <p className="max-w-3xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Explore 100+ authenticated Islamic knowledge topics covering Aqeedah, Quranic Sciences, Sunnah & Hadith, Seerat-un-Nabi ﷺ, Fiqh, Islamic History, and Spiritual Duas.
          </p>

          {/* Nav Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'all'
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-blue-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>All Features (100+)</span>
            </button>

            <button
              onClick={() => setActiveTab('bookmarked')}
              className={`px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'bookmarked'
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-blue-900'
              }`}
            >
              <Bookmark className="w-4 h-4 text-amber-400" />
              <span>Saved Items ({bookmarkedIds.length})</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content View */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Search Bar & Category Filter Pills */}
        <div className="space-y-6">
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-4 w-5 h-5 text-amber-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search through 100+ Islamic topics, titles, references..."
              className="w-full pl-12 pr-4 py-4 bg-slate-900 border-2 border-amber-500/50 rounded-2xl text-white text-sm focus:outline-none focus:border-amber-400 shadow-2xl backdrop-blur-md"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-4 text-xs text-slate-400 hover:text-white bg-slate-800 px-2 py-1 rounded-lg"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {ISLAMIC_100_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all flex items-center space-x-1.5 ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-lg border border-blue-400'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-blue-950'
                }`}
              >
                <span>{cat.name} ({cat.urdu})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Features Grid (100+ Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFeatures.map((item, index) => {
            const isBookmarked = bookmarkedIds.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => setSelectedFeature(item)}
                className="bg-slate-900 border border-blue-900/80 rounded-3xl p-6 shadow-2xl hover:border-amber-500/60 transition-all duration-300 cursor-pointer group flex flex-col justify-between space-y-4 hover:-translate-y-1 relative"
              >
                {/* Top Badge & Bookmark */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-blue-950 text-amber-400 border border-blue-800 text-[10px] font-bold uppercase tracking-wider">
                    #{index + 1} • {item.categoryUrdu}
                  </span>

                  <button
                    onClick={(e) => toggleBookmark(item.id, e)}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                      isBookmarked
                        ? 'bg-amber-500 text-slate-950 shadow-lg'
                        : 'bg-slate-950 text-slate-400 hover:text-amber-400 border border-blue-900'
                    }`}
                    title="Bookmark feature"
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Title & Description */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm font-arabic font-bold text-amber-400">
                    {item.urduTitle}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {item.urduDesc}
                  </p>
                </div>

                {/* Reference & Actions */}
                <div className="pt-4 border-t border-blue-950 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium truncate max-w-[160px]" title={item.reference}>
                    {item.reference}
                  </span>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadPdf(item);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/40 flex items-center space-x-1 transition-all"
                      title="Download PDF"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-bold">PDF</span>
                    </button>

                    <span className="text-amber-400 group-hover:translate-x-1 transition-transform flex items-center">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredFeatures.length === 0 && (
          <div className="text-center py-20 space-y-4 bg-slate-900/50 rounded-3xl border border-blue-900">
            <p className="text-lg font-bold text-slate-300">No Islamic features found matching your search.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Feature Detail Modal */}
      {selectedFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-amber-500/60 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-blue-900 pb-4">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">{selectedFeature.categoryUrdu}</span>
                <h2 className="text-2xl font-black text-white">{selectedFeature.title}</h2>
                <p className="text-lg font-arabic font-bold text-amber-300">{selectedFeature.urduTitle}</p>
              </div>

              <button
                onClick={() => setSelectedFeature(null)}
                className="w-10 h-10 rounded-full bg-slate-950 text-slate-400 hover:text-white flex items-center justify-center border border-blue-900"
              >
                ✕
              </button>
            </div>

            {selectedFeature.arabicText && (
              <div className="p-4 rounded-2xl bg-blue-950/60 border border-amber-500/30 text-center space-y-2">
                <p className="text-2xl font-arabic font-bold text-amber-300 leading-loose">
                  {selectedFeature.arabicText}
                </p>
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-1">
                تفصیل (Urdu Explanation):
                <p className="text-sm text-slate-200 leading-relaxed font-light">{selectedFeature.urduDesc}</p>
              </div>

              <div className="space-y-1">
                English Translation & Detail:
                <p className="text-sm text-slate-300 leading-relaxed font-light">{selectedFeature.englishDesc}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-blue-900 space-y-1 text-xs">
                <p className="text-amber-400 font-bold">Reference / Source: {selectedFeature.reference}</p>
                <p className="text-slate-300">Spiritual Significance: {selectedFeature.significance}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-blue-900">
              <button
                onClick={() => handleCopyFeature(selectedFeature)}
                className="px-5 py-2.5 rounded-xl bg-slate-950 text-slate-300 hover:text-white border border-blue-800 text-xs font-bold flex items-center space-x-2"
              >
                {copiedId === selectedFeature.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedId === selectedFeature.id ? 'Copied!' : 'Copy Text'}</span>
              </button>

              <button
                onClick={() => handleDownloadPdf(selectedFeature)}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center space-x-2 shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Download Modal */}
      {downloadModalItem && (
        <DownloadModal
          item={downloadModalItem}
          isOpen={!!downloadModalItem}
          onClose={() => setDownloadModalItem(null)}
        />
      )}

    </div>
  );
};
