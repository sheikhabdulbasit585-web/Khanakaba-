import React from 'react';
import { MapPin, Sparkles, BookOpen } from 'lucide-react';

export const MadinahInfoPortal: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-emerald-950/80 border border-emerald-800/80 px-4 py-1.5 rounded-full text-emerald-300 text-xs font-bold">
          <MapPin className="w-4 h-4 text-emerald-400" />
          <span>Madinah Al-Munawwarah</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">The City of the Prophet ﷺ</h1>
        <p className="text-sm text-slate-300">
          Explore Masjid an-Nabawi, the Green Dome, Rawdah Al-Jannah, and blessed historical sites of Madinah.
        </p>
      </div>

      {/* Hero Featured Banner */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-900/60 aspect-[21/9]">
        <img 
          src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=1600" 
          alt="Madinah Al-Munawwarah"
          className="w-full h-full object-cover filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        <div className="absolute bottom-8 left-8 right-8 space-y-2">
          <span className="text-emerald-400 font-arabic text-xl">المدينة المنورة</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Masjid an-Nabawi & The Green Dome</h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            The resting place of Prophet Muhammad ﷺ, a sanctuary of peace, spirituality, and divine illumination.
          </p>
        </div>
      </div>

      {/* Informational Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="bg-slate-900 border border-emerald-950 p-8 rounded-3xl space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Masjid an-Nabawi</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            The Prophet’s Mosque is the second holiest site in Islam. Millions of pilgrims visit to offer Salah and send salutations upon Prophet Muhammad ﷺ.
          </p>
        </div>

        <div className="bg-slate-900 border border-emerald-950 p-8 rounded-3xl space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Rawdah Al-Jannah</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            "Between my house and my pulpit is a garden from the gardens of Paradise (Rawdah)." One of the most blessed spots on Earth inside Masjid an-Nabawi.
          </p>
        </div>

        <div className="bg-slate-900 border border-emerald-950 p-8 rounded-3xl space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Historical Ziyarat in Madinah</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Important sites include Quba Mosque (the first mosque built in Islam), Mount Uhud, Masjid Qiblatayn, and Jannat al-Baqi cemetery.
          </p>
        </div>

      </div>

    </div>
  );
};
