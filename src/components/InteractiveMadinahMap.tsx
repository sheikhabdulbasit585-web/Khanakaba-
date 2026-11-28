import React, { useState } from 'react';
import { MapPin, Building2, Sparkles, Navigation, Info, ArrowRight } from 'lucide-react';

interface MadinahLandmark {
  id: string;
  name: string;
  urduName: string;
  arabicName: string;
  x: number; // percentage on SVG map
  y: number; // percentage on SVG map
  distanceFromNabawi: string;
  significance: string;
  urduDesc: string;
}

const MADINAH_LANDMARKS: MadinahLandmark[] = [
  {
    id: 'l1',
    name: 'Masjid an-Nabawi & Al-Rawdah',
    urduName: 'مسجد نبوی ﷺ اور روضہ مبارک',
    arabicName: 'المسجد النبوي الشريف',
    x: 50,
    y: 50,
    distanceFromNabawi: '0 km (Center)',
    significance: 'The Prophet’s Mosque, Roza-e-Rasool ﷺ, and Riyad-ul-Jannah.',
    urduDesc: 'مدینہ منورہ کا مرکز، جہاں مسجد نبوی ﷺ، روضہ رسول ﷺ اور جنت کے باغوں میں سے ایک باغ (روضا شریفہ) واقع ہے۔'
  },
  {
    id: 'l2',
    name: 'Jannat ul Baqi',
    urduName: 'جنت البقیع',
    arabicName: 'مقبرة البقيع',
    x: 62,
    y: 48,
    distanceFromNabawi: '0.3 km East',
    significance: 'Historic cemetery where thousands of Sahabah and Ahlul-Bayt are buried.',
    urduDesc: 'مسجد نبوی کے مشرق میں واقع تاریخی قبرستان جہاں ہزاروں صحابہ کرام، ازواج مطہرات اور اہل بیت مدفون ہیں۔'
  },
  {
    id: 'l3',
    name: 'Masjid Quba',
    urduName: 'مسجد قباء',
    arabicName: 'مسجد قباء',
    x: 45,
    y: 78,
    distanceFromNabawi: '3.5 km South',
    significance: 'First mosque built in Islamic history by Prophet Muhammad ﷺ.',
    urduDesc: 'اسلام کی پہلی مسجد جس کی بنیاد نبی کریم ﷺ نے ہجرت کے وقت رکھی۔ یہاں دو رکعت نفل کا ثواب عمرے کے برابر ہے۔'
  },
  {
    id: 'l4',
    name: 'Masjid Qiblatain',
    urduName: 'مسجد قبلتین',
    arabicName: 'مسجد القبلتين',
    x: 30,
    y: 35,
    distanceFromNabawi: '5.0 km North-West',
    significance: 'Historic site where direction of prayer shifted from Jerusalem to Makkah.',
    urduDesc: 'وہ تاریخی مسجد جہاں نماز کے دوران قبلہ بیت المقدس سے کعبہ مشرفہ کی طرف تبدیل ہوا۔'
  },
  {
    id: 'l5',
    name: 'Mount Uhud & Martyrs',
    urduName: 'کوہِ احد اور شہداءِ احد',
    arabicName: 'جبل أحد وشهداء أحد',
    x: 55,
    y: 18,
    distanceFromNabawi: '5.2 km North',
    significance: 'Sacred battlefield of Uhud and resting place of 70 martyrs including Hamza (RA).',
    urduDesc: 'غزوہ احد کا مقدس میدان اور شہداء احد کا مدفن، جہاں حضرت حمزہ رضی اللہ عنہ اور دیگر صحابہ نے جامِ شہادت نوش کیا۔'
  },
  {
    id: 'l6',
    name: 'Battle of Khandaq (Seven Mosques)',
    urduName: 'میدانِ خندق (سات مساجد)',
    arabicName: 'موقع غزوة الخندق (السبع مساجد)',
    x: 34,
    y: 42,
    distanceFromNabawi: '2.8 km North-West',
    significance: 'Site of the Battle of the Trench during the prophetic era.',
    urduDesc: 'غزوہ خندق کا تاریخی مقام جہاں مسلمانوں نے مدینہ کی حفاظت کے لیے خندق کھودی تھی۔'
  }
];

export const InteractiveMadinahMap: React.FC = () => {
  const [selectedLandmark, setSelectedLandmark] = useState<MadinahLandmark>(MADINAH_LANDMARKS[0]);

  return (
    <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-8 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-emerald-800/80 pb-6 relative z-10">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 bg-emerald-950 border border-emerald-700 px-3.5 py-1 rounded-full text-emerald-300 text-xs font-bold">
            <Navigation className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Interactive Ziyarat Map of Madinah Munawwarah</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">Interactive Madinah Map & Landmarks</h2>
          <p className="text-xs text-slate-300">
            Click on any historical landmark pin on the Madinah map to explore its history, distance from Masjid Nabawi, and Ziyarat significance.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* SVG Interactive Map */}
        <div className="lg:col-span-7 bg-slate-950 border border-emerald-900 rounded-3xl p-6 relative overflow-hidden shadow-inner flex items-center justify-center min-h-[420px]">
          {/* SVG Map Canvas */}
          <svg className="w-full h-full max-h-[420px] drop-shadow-2xl" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Map Roads & Zones */}
            <path d="M50 250 Q 250 150 450 300" stroke="#064e3b" strokeWidth="8" strokeDasharray="6 6" opacity="0.6" />
            <path d="M250 50 Q 300 250 200 450" stroke="#064e3b" strokeWidth="8" strokeDasharray="6 6" opacity="0.6" />
            <circle cx="250" cy="250" r="180" stroke="#047857" strokeWidth="2" opacity="0.3" />
            <circle cx="250" cy="250" r="110" stroke="#047857" strokeWidth="1.5" opacity="0.3" />

            {/* Landmarks Pins */}
            {MADINAH_LANDMARKS.map(landmark => {
              const isSelected = selectedLandmark.id === landmark.id;
              // map percentage to svg coordinates (0-500)
              const cx = (landmark.x / 100) * 500;
              const cy = (landmark.y / 100) * 500;

              return (
                <g
                  key={landmark.id}
                  onClick={() => setSelectedLandmark(landmark)}
                  className="cursor-pointer group"
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 22 : 16}
                    fill={isSelected ? '#f59e0b' : '#10b981'}
                    opacity="0.3"
                    className="animate-ping"
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 14 : 10}
                    fill={isSelected ? '#f59e0b' : '#059669'}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    className="transition-transform group-hover:scale-125"
                  />
                  <text
                    x={cx}
                    y={cy - 18}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="bold"
                    className="pointer-events-none drop-shadow-md"
                  >
                    {landmark.name.split(' ')[0]}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="absolute bottom-4 left-4 bg-slate-900/90 border border-emerald-800 px-3 py-1.5 rounded-xl text-[10px] text-slate-300 backdrop-blur-md">
            📍 Click any map marker to view historical details
          </div>
        </div>

        {/* Selected Landmark Detail Card */}
        <div className="lg:col-span-5 bg-slate-950 border border-emerald-900 rounded-3xl p-6 shadow-2xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-emerald-950 text-amber-300 border border-emerald-800 text-[10px] font-bold uppercase">
                {selectedLandmark.distanceFromNabawi}
              </span>
              <span className="text-sm font-arabic font-bold text-emerald-400">{selectedLandmark.arabicName}</span>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-white">{selectedLandmark.name}</h3>
              <p className="text-base font-arabic font-bold text-amber-400">{selectedLandmark.urduName}</p>
              <p className="text-xs text-slate-300 leading-relaxed font-light">{selectedLandmark.urduDesc}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-emerald-950 space-y-1 text-xs">
              <span className="text-amber-400 font-bold uppercase text-[10px] block">Historical Significance:</span>
              <p className="text-slate-300">{selectedLandmark.significance}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-emerald-950 flex items-center justify-between text-xs text-amber-400 font-bold">
            <span>Ziyarat Verified Site</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
        </div>

      </div>

    </div>
  );
};
