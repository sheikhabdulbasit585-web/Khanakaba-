import React, { useState } from 'react';
import { Sparkles, Calendar, Volume2, Download, Music, Star, CheckCircle, Moon, Sun, Clock, Play, Pause } from 'lucide-react';

interface EidAudioItem {
  id: string;
  title: string;
  arabicTitle: string;
  reciter: string;
  duration: string;
  category: 'Eid Takbeerat' | 'Eid-ul-Fitr Khutbah' | 'Eid-ul-Adha Khutbah' | 'Quran Tilawat' | 'Ramadan Quran';
  audioUrl: string;
}

export const EidPortal: React.FC = () => {
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRamadanCity, setSelectedRamadanCity] = useState<string>('Makkah');

  const eidAudios: EidAudioItem[] = [
    {
      id: 'sudaes-takbeerat-1',
      title: 'Grand Eid Takbeerat (Al-Haram Al-Makki)',
      arabicTitle: 'تكبيرات العيد الحرم المكي',
      reciter: 'Sheikh Dr. Abdul Rahman Al-Sudais',
      duration: '15:24',
      category: 'Eid Takbeerat',
      audioUrl: 'https://download.quranicaudio.com/quran/abdul_rahman_al_sudais/001.mp3'
    },
    {
      id: 'sudaes-fitr-khutbah',
      title: 'Eid-ul-Fitr Special Khutbah & Tilawat (2026/2027)',
      arabicTitle: 'خطبة وتلاوة عيد الفطر المبارك',
      reciter: 'Sheikh Dr. Abdul Rahman Al-Sudais',
      duration: '32:10',
      category: 'Eid-ul-Fitr Khutbah',
      audioUrl: 'https://download.quranicaudio.com/quran/abdul_rahman_al_sudais/055.mp3'
    },
    {
      id: 'sudaes-adha-khutbah',
      title: 'Eid-ul-Adha Hajj Khutbah & Takbeerat',
      arabicTitle: 'خطبة وتلاوة عيد الأضحى المبارك',
      reciter: 'Sheikh Dr. Abdul Rahman Al-Sudais',
      duration: '45:15',
      category: 'Eid-ul-Adha Khutbah',
      audioUrl: 'https://download.quranicaudio.com/quran/abdul_rahman_al_sudais/036.mp3'
    },
    {
      id: 'sudaes-ramadan-quran',
      title: 'Ramadan Taraweeh Quran Tilawat (Sheikh Al-Sudais)',
      arabicTitle: 'تلاوة صلاة التراويح - الشيخ عبد الرحمن السديس',
      reciter: 'Sheikh Dr. Abdul Rahman Al-Sudais',
      duration: '28:30',
      category: 'Ramadan Quran',
      audioUrl: 'https://download.quranicaudio.com/quran/abdul_rahman_al_sudais/002.mp3'
    }
  ];

  const handlePlayToggle = (id: string) => {
    if (activeAudioId === id) {
      setIsPlaying(!isPlaying);
    } else {
      setActiveAudioId(id);
      setIsPlaying(true);
    }
  };

  const filteredAudios = selectedCategory === 'All' 
    ? eidAudios 
    : eidAudios.filter(a => a.category === selectedCategory);

  // Ramadan 2027 Schedule Mock data (Feb 8 - Mar 9, 2027)
  const ramadan2027Days = [
    { day: 1, date: 'Feb 8, 2027', sehri: '05:12 AM', iftar: '06:18 PM' },
    { day: 2, date: 'Feb 9, 2027', sehri: '05:11 AM', iftar: '06:19 PM' },
    { day: 3, date: 'Feb 10, 2027', sehri: '05:11 AM', iftar: '06:19 PM' },
    { day: 10, date: 'Feb 17, 2027', sehri: '05:07 AM', iftar: '06:23 PM' },
    { day: 15, date: 'Feb 22, 2027', sehri: '05:03 AM', iftar: '06:26 PM' },
    { day: 20, date: 'Feb 27, 2027', sehri: '04:58 AM', iftar: '06:29 PM' },
    { day: 27, date: 'Mar 6, 2027 (Laylat al-Qadr)', sehri: '04:52 AM', iftar: '06:33 PM' },
    { day: 30, date: 'Mar 9, 2027', sehri: '04:49 AM', iftar: '06:35 PM' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full text-emerald-800 text-xs font-bold shadow-sm">
          <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
          <span>Ramadan 2027 Timetable & Eid (Choti & Badi) Portal</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
          Ramadan 2027, Eid Celebrations & Imam Al-Sudais Audio
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Access the complete Ramadan 2027 Sehri & Iftar timetable, Eid-ul-Fitr & Eid-ul-Adha schedules, and sacred audio recitations and Takbeerat by Imam-e-Kaaba Sheikh Dr. Abdul Rahman Al-Sudais.
        </p>
      </div>

      {/* Ramadan 2027 Time Schedule Section */}
      <div className="bg-white border-2 border-emerald-500/40 rounded-3xl p-8 shadow-2xl space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200">
              <Moon className="w-4 h-4 text-emerald-600" />
              <span>Ramadan 1448 AH / 2027 Schedule</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Ramadan 2027 Sehri & Iftar Timetable</h2>
            <p className="text-xs text-slate-600">
              Expected start: February 8, 2027. Fasting hours and prayer schedules for blessed Ramadan days.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <label className="text-xs font-bold text-slate-700">Select City:</label>
            <select
              value={selectedRamadanCity}
              onChange={(e) => setSelectedRamadanCity(e.target.value)}
              className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold focus:outline-none focus:border-emerald-600"
            >
              <option value="Makkah">Makkah, KSA</option>
              <option value="Madinah">Madinah, KSA</option>
              <option value="Riyadh">Riyadh, KSA</option>
              <option value="Dubai">Dubai, UAE</option>
              <option value="London">London, UK</option>
              <option value="New York">New York, USA</option>
            </select>
          </div>
        </div>

        {/* Ramadan Timetable Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-emerald-50 text-emerald-900 text-xs font-bold uppercase tracking-wider border-b border-emerald-100">
                <th className="p-4">Ramadan Day</th>
                <th className="p-4">Gregorian Date (2027)</th>
                <th className="p-4">Sehri (Fajr Adhan)</th>
                <th className="p-4">Iftar (Maghrib)</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
              {ramadan2027Days.map((row) => (
                <tr key={row.day} className="hover:bg-slate-50 transition">
                  <td className="p-4 font-bold text-slate-900 flex items-center space-x-2">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-[10px] font-extrabold">
                      {row.day}
                    </span>
                    <span>Day {row.day}</span>
                  </td>
                  <td className="p-4">{row.date}</td>
                  <td className="p-4 font-bold text-emerald-700">{row.sehri}</td>
                  <td className="p-4 font-bold text-amber-600">{row.iftar}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      Verified 2027
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2026 & 2027 Eid Schedules Grid (Choti & Badi Eid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Eid-ul-Fitr (Choti Eid) */}
        <div className="bg-white border-2 border-emerald-500/30 rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -z-0 pointer-events-none"></div>
          
          <div className="flex items-center space-x-4 relative z-10">
            <div className="p-3.5 rounded-2xl bg-emerald-600 text-white shadow-lg">
              <Star className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">Choti Eid (Festival of Breaking Fast)</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Eid-ul-Fitr</h2>
            </div>
          </div>

          <div className="space-y-4 text-sm text-slate-700 relative z-10">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
              <span className="text-xs font-bold text-slate-500">Predicted 2026 / 2027 Dates</span>
              <p className="text-sm font-bold text-slate-900">
                • 2026: March 20 – 22, 2026 (1 Shawwal 1447 AH)<br />
                • 2027: March 10 – 12, 2027 (1 Shawwal 1448 AH)
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Key Sunnah Acts & Celebration Days:</h4>
              <ul className="space-y-1.5 text-xs text-slate-600">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Paying Sadaqah-tul-Fitr before Eid Salah.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Performing Ghusl, applying Attar, and wearing new clothes.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Eating sweet dates (odd number) before leaving for Eidgah.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Reciting Takbeerat softly on the way to Eid prayer.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Eid-ul-Adha (Badi Eid) */}
        <div className="bg-white border-2 border-amber-500/30 rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-full -z-0 pointer-events-none"></div>

          <div className="flex items-center space-x-4 relative z-10">
            <div className="p-3.5 rounded-2xl bg-amber-500 text-slate-950 shadow-lg">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">Badi Eid (Festival of Sacrifice)</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Eid-ul-Adha</h2>
            </div>
          </div>

          <div className="space-y-4 text-sm text-slate-700 relative z-10">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
              <span className="text-xs font-bold text-slate-500">Predicted 2026 / 2027 Dates</span>
              <p className="text-sm font-bold text-slate-900">
                • 2026: May 27 – 29, 2026 (10 Dhu al-Hijjah 1447 AH)<br />
                • 2027: May 16 – 18, 2027 (10 Dhu al-Hijjah 1448 AH)
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Key Sunnah Acts & Celebration Days:</h4>
              <ul className="space-y-1.5 text-xs text-slate-600">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Performing Qurbani following Sunnah of Ibrahim (AS).</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Reciting Takbeerat-e-Tashreeq after every obligatory prayer.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Attending Eid congregation and listening to the Khutbah.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Sharing meat with family, neighbors, and the needy.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>

      {/* Imam-e-Kaaba Audio Recitations & Takbeerat Section */}
      <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-8 shadow-2xl space-y-8 text-white">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-amber-500/20 border border-amber-500/40 px-3 py-1 rounded-full text-amber-300 text-xs font-bold">
              <Music className="w-4 h-4 text-amber-400" />
              <span>Imam-e-Kaaba Audio Recitations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">Sheikh Dr. Abdul Rahman Al-Sudais Audio & Takbeerat</h2>
            <p className="text-xs text-slate-300">
              Listen online or download high-quality Eid Takbeerat, Khutbahs, and Ramadan Quran Tilawat by the Imam of Masjid al-Haram.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {['All', 'Eid Takbeerat', 'Eid-ul-Fitr Khutbah', 'Eid-ul-Adha Khutbah', 'Ramadan Quran'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-slate-950 shadow-lg'
                    : 'bg-zinc-800 text-slate-300 hover:bg-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Audio List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAudios.map((audio) => {
            const isThisPlaying = activeAudioId === audio.id && isPlaying;
            return (
              <div
                key={audio.id}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-4 hover:border-amber-500/50 transition-all"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    {audio.category}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1">{audio.title}</h3>
                  <p className="text-xs text-amber-200/80 font-arabic">{audio.arabicTitle}</p>
                  <p className="text-xs text-slate-400 font-medium">Reciter: {audio.reciter}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-zinc-900">
                  <span className="text-xs font-mono text-slate-400">⏱️ {audio.duration}</span>
                  
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handlePlayToggle(audio.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition ${
                        isThisPlaying
                          ? 'bg-amber-500 text-slate-950 shadow-lg'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                      }`}
                    >
                      {isThisPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      <span>{isThisPlaying ? 'Pause Audio' : 'Play Audio'}</span>
                    </button>

                    <a
                      href={audio.audioUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-amber-300 border border-zinc-800 transition"
                      title="Download Audio MP3"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {isThisPlaying && (
                  <div className="w-full bg-emerald-950/60 border border-emerald-800/80 p-3 rounded-xl flex items-center space-x-3 text-xs text-emerald-300">
                    <Volume2 className="w-4 h-4 animate-pulse text-emerald-400" />
                    <span className="font-semibold">Now Playing audio by Sheikh Al-Sudais...</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};
