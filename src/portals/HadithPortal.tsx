import React, { useState, useMemo } from 'react';
import { HadithItem } from '../types';
import { get10000Hadiths, TOTAL_HADITHS_COUNT } from '../data/hadithData';
import { BookOpen, Search, Heart, Share2, Sparkles, Filter, Bookmark, Copy, Check, Download, FileText } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailService';
import jsPDF from 'jspdf';

export const HadithPortal: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<string>('All');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(null), 3000);
  };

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

  const handleDownloadFilteredPdf = () => {
    const doc = new jsPDF();
    let y = 15;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("PROJECT TAGDEED - HADITH COLLECTION REPORT", 14, y);
    y += 8;
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text(`Filters: Book - ${selectedBook} | Topic - ${selectedTopic} | Matching Results: ${filteredHadiths.length}`, 14, y);
    y += 10;

    filteredHadiths.slice(0, 40).forEach((h, index) => {
      if (y > 270) {
        doc.addPage();
        y = 15;
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(`${index + 1}. ${h.book} (#${h.hadithNumber}) [Topic: ${h.topic}]`, 14, y);
      y += 5;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.text(`Narrator: ${h.narrator}`, 14, y);
      y += 4;
      doc.text(`Urdu: ${h.urdu.substring(0, 110)}...`, 14, y);
      y += 4;
      doc.text(`English: ${h.english.substring(0, 120)}...`, 14, y);
      y += 8;
    });

    doc.save(`Hadith_Report_${selectedBook}_${selectedTopic}.pdf`);
    showNotification("Filtered Hadith search results downloaded as PDF successfully!");
  };

  const handleDownloadSinglePdf = (h: HadithItem) => {
    const doc = new jsPDF();
    let y = 20;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(`Hadith Card: ${h.book} #${h.hadithNumber}`, 14, y);
    y += 8;
    doc.setFontSize(10);
    doc.text(`Topic: ${h.topic} | Narrator: ${h.narrator}`, 14, y);
    y += 12;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Arabic Text:", 14, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(h.arabic, 14, y, { maxWidth: 180 });
    y += 20;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Urdu Translation:", 14, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.text(h.urdu, 14, y, { maxWidth: 180 });
    y += 25;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("English Translation:", 14, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.text(h.english, 14, y, { maxWidth: 180 });

    doc.save(`Hadith_${h.book}_${h.hadithNumber}.pdf`);
    showNotification(`Hadith #${h.hadithNumber} downloaded as formatted PDF!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 relative">
      
      {/* Toast Notification */}
      {notificationMsg && (
        <div className="fixed bottom-8 right-8 z-50 bg-slate-900 border border-amber-500 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center space-x-3 text-xs font-bold animate-fadeIn">
          <Check className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{notificationMsg}</span>
        </div>
      )}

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

        {/* Topic Filter & PDF Download Button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 border-t border-slate-800">
          <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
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

          <button
            onClick={handleDownloadFilteredPdf}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-amber-500/20 hover:from-amber-400 transition-all cursor-pointer shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download Filtered PDF Report</span>
          </button>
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
                  onClick={() => handleDownloadSinglePdf(h)}
                  className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-amber-300 transition-colors flex items-center space-x-1 text-xs"
                  title="Download Hadith Card as PDF"
                >
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">PDF Card</span>
                </button>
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

            <div className="space-y-4">
              <div className="text-right font-arabic text-xl sm:text-2xl text-amber-300 leading-loose">
                {h.arabic}
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-900/40 text-emerald-200 text-sm leading-relaxed font-serif">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">Urdu Translation (اردو ترجمہ):</span>
                {h.urdu}
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200 text-xs sm:text-sm leading-relaxed font-light">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">English Translation:</span>
                {h.english}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 text-[11px] text-slate-400">
              <span className="italic">Narrator: <strong className="text-slate-300">{h.narrator}</strong></span>
              <span className="text-emerald-400 font-medium">Authentic Sahih Reference</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-3 pt-6">
          <button
            onClick={() => setPage(p => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-bold disabled:opacity-40 hover:bg-slate-800 transition-colors"
          >
            Previous Page
          </button>
          <span className="text-xs text-slate-400 font-bold">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-bold disabled:opacity-40 hover:bg-slate-800 transition-colors"
          >
            Next Page
          </button>
        </div>
      )}

    </div>
  );
};
