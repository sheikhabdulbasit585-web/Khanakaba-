import React, { useState, useMemo } from 'react';
import { HadithItem } from '../types';
import { get10000Hadiths, TOTAL_HADITHS_COUNT } from '../data/hadithData';
import { BookOpen, Search, Heart, Share2, Sparkles, Filter, Bookmark, Copy, Check } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailService';

export const HadithPortal: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<string>('All');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const pageSize = 20;
  const allHadiths = useMemo(() => get10000Hadiths(), []);

  const booksList = ['All', 'Sahih Al-Bukhari', 'Sahih Muslim', 'Jami At-Tirmidhi', 'Sunan An-Nasa\'i', 'Sunan Abu Dawud', 'Sunan Ibn Majah'];
  const topicsList = ['All', 'Faith (Iman)', 'Worship (Salah)', 'Manners (Akhlaq)', 'Knowledge', 'Patience (Sabr)', 'Forgiveness', 'Rizq'];

  const filteredHadiths = useMemo(() => {
    return allHadiths.filter(h => {
      const matchBook = selectedBook === 'All' || h.book === selectedBook;
      const matchTopic = selectedTopic === 'All' || h.topic === selectedTopic;
      const matchQuery = searchQuery.trim() === '' || 
        h.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.urdu.includes(searchQuery) ||
        h.narrator.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.hadithNumber.toString() === searchQuery.trim();
      return matchBook && matchTopic && matchQuery;
    });
  }, [allHadiths, selectedBook, selectedTopic, searchQuery]);

  const paginatedHadiths = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredHadiths.slice(start, start + pageSize);
  }, [filteredHadiths, page]);

  const totalPages = Math.ceil(filteredHadiths.length / pageSize);

  const toggleFavorite = (h: HadithItem) => {
    if (favorites.includes(h.id)) {
      setFavorites(favorites.filter(id => id !== h.id));
    } else {
      setFavorites([...favorites, h.id]);
      sendEmailNotification({
        subject: 'Hadith Bookmarked',
        message: `User bookmarked Hadith #${h.hadithNumber} from ${h.book} (${h.topic})`
      });
    }
  };

  const copyHadith = (h: HadithItem) => {
    const text = `Hadith #${h.hadithNumber} (${h.book})\nNarrated by: ${h.narrator}\n\n${h.arabic}\n\n${h.urdu}\n\n${h.english}`;
    navigator.clipboard.writeText(text);
    setCopiedId(h.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/40 px-5 py-2 rounded-full text-amber-300 text-xs font-bold shadow-lg">
          <BookOpen className="w-4 h-4 text-amber-400" />
          <span>Complete Collection ({TOTAL_HADITHS_COUNT.toLocaleString()} Authentic Hadiths)</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Al-Hadith Al-Sharif Portal</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Explore 10,000 authentic sayings and traditions of Prophet Muhammad ﷺ across Sahih Al-Bukhari, Sahih Muslim, Tirmidhi, and Sunan collections.
        </p>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-slate-900 border border-emerald-900/60 p-6 rounded-3xl shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          
          {/* Search Input */}
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
              placeholder="Search by keyword, narrator, or number..."
              className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Book Filter */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
            <span className="text-xs text-slate-400 font-bold whitespace-nowrap">Book:</span>
            {booksList.map(b => (
              <button
                key={b}
                onClick={() => { setSelectedBook(b); setPage(1); }}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedBook === b ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30' : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-emerald-950'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Topic Filter */}
        <div className="flex items-center space-x-2 overflow-x-auto pt-2 border-t border-slate-800">
          <span className="text-xs text-slate-400 font-bold whitespace-nowrap">Topic:</span>
          {topicsList.map(t => (
            <button
              key={t}
              onClick={() => { setSelectedTopic(t); setPage(1); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedTopic === t ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-emerald-950'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count & Pagination Info */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-2">
        <span>Showing {filteredHadiths.length.toLocaleString()} matching Hadiths (Page {page} of {totalPages || 1})</span>
        <span className="text-amber-400 font-medium">All 10,000 records loaded</span>
      </div>

      {/* Hadiths List Grid */}
      <div className="space-y-6">
        {paginatedHadiths.map((h) => (
          <div 
            key={h.id}
            className="bg-slate-900 border border-emerald-950 p-6 sm:p-8 rounded-3xl shadow-xl space-y-5 relative group hover:border-amber-500/40 transition-all"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
                  {h.book} #{h.hadithNumber}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 text-xs font-semibold">
                  {h.topic}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => copyHadith(h)}
                  className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-amber-300 transition-colors flex items-center space-x-1 text-xs"
                  title="Copy Hadith"
                >
                  {copiedId === h.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span className="hidden sm:inline">{copiedId === h.id ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  onClick={() => toggleFavorite(h)}
                  className={`p-2.5 rounded-xl bg-slate-950 border border-slate-800 transition-colors ${
                    favorites.includes(h.id) ? 'text-pink-400 border-pink-500/40' : 'text-slate-400 hover:text-pink-400'
                  }`}
                  title="Bookmark Hadith"
                >
                  <Heart className={`w-4 h-4 ${favorites.includes(h.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-amber-400">Narrated by: {h.narrator}</p>
              <div className="bg-slate-950 p-6 rounded-2xl border border-emerald-950 text-right">
                <p className="font-arabic text-xl sm:text-2xl text-emerald-200 leading-loose">{h.arabic}</p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <p className="text-sm font-arabic text-amber-200/90 leading-relaxed">{h.urdu}</p>
              <p className="text-xs text-slate-300 leading-relaxed">{h.english}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-3 pt-6">
          <button
            onClick={() => { setPage(prev => Math.max(prev - 1, 1)); window.scrollTo({ top: 400, behavior: 'smooth' }); }}
            disabled={page === 1}
            className="px-5 py-2.5 rounded-xl bg-slate-900 border border-emerald-900 text-xs font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-40"
          >
            Previous Page
          </button>
          <span className="text-xs text-amber-400 font-bold">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => { setPage(prev => Math.min(prev + 1, totalPages)); window.scrollTo({ top: 400, behavior: 'smooth' }); }}
            disabled={page === totalPages}
            className="px-5 py-2.5 rounded-xl bg-slate-900 border border-emerald-900 text-xs font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-40"
          >
            Next Page
          </button>
        </div>
      )}

    </div>
  );
};
