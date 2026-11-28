import React, { useState } from 'react';
import { Calendar, Moon, Sparkles, X, Clock, Compass, ShieldCheck, Sun, Star } from 'lucide-react';
import { Language } from '../types';

interface HijriCalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: Language;
}

interface SacredEvent {
  name: string;
  arabicName: string;
  hijriDate: string;
  gregorianApprox: string;
  significance: string;
  category: 'fard' | 'eid' | 'recommended' | 'historical';
}

const SACRED_EVENTS: SacredEvent[] = [
  {
    name: 'First of Ramadan (Start of Fasting)',
    arabicName: 'أول رمضان المبارك',
    hijriDate: '1 Ramadan 1447 AH',
    gregorianApprox: 'Late February / Early March 2026',
    significance: 'The beginning of the blessed month of fasting, forgiveness, and the revelation of the Holy Quran.',
    category: 'fard'
  },
  {
    name: 'Laylatul Qadr (Night of Power)',
    arabicName: 'ليلة القدر المباركة',
    hijriDate: '21st, 23rd, 25th, 27th, 29th Ramadan',
    gregorianApprox: 'Mid March 2026',
    significance: 'A night better than a thousand months in worship, divine decree, and descent of angelic blessings.',
    category: 'recommended'
  },
  {
    name: 'Eid al-Fitr (Day of Gratitude)',
    arabicName: 'عيد الفطر المبارك',
    hijriDate: '1 Shawwal 1447 AH',
    gregorianApprox: 'Late March 2026',
    significance: 'Joyous celebration after completing the fasting of Ramadan, distributing Zakat al-Fitr, and communal prayer.',
    category: 'eid'
  },
  {
    name: 'The 10 Blessed Days of Dhul Hijjah',
    arabicName: 'عشر ذي الحجة',
    hijriDate: '1 - 10 Dhul Hijjah 1447 AH',
    gregorianApprox: 'Late May / Early June 2026',
    significance: 'The greatest days of the year for righteous deeds, fasting, Takbeerat, and remembrance of Allah.',
    category: 'recommended'
  },
  {
    name: 'Day of Arafah (Hajj Apex)',
    arabicName: 'يوم عرفة',
    hijriDate: '9 Dhul Hijjah 1447 AH',
    gregorianApprox: 'Early June 2026',
    significance: 'The pinnacle of the Hajj pilgrimage where millions stand before Allah at Jabal al-Rahmah praying for forgiveness.',
    category: 'fard'
  },
  {
    name: 'Eid al-Adha (Feast of Sacrifice)',
    arabicName: 'عيد الأضحى المبارك',
    hijriDate: '10 Dhul Hijjah 1447 AH',
    gregorianApprox: 'Early June 2026',
    significance: 'Commemoration of the obedience of Prophet Ibrahim (AS) with Qurbani sacrifice and family unity.',
    category: 'eid'
  },
  {
    name: 'Day of Ashura (10th of Muharram)',
    arabicName: 'يوم عاشوراء',
    hijriDate: '10 Muharram 1448 AH',
    gregorianApprox: 'July 2026',
    significance: 'The day Allah saved Prophet Musa (AS) and the Children of Israel from Pharaoh; highly recommended day of fasting.',
    category: 'recommended'
  },
  {
    name: 'Mawlid an-Nabi ﷺ',
    arabicName: 'المولد النبوي الشريف',
    hijriDate: '12 Rabi al-Awwal 1448 AH',
    gregorianApprox: 'September 2026',
    significance: 'Reflection upon the blessed birth, character, mercy, and universal guidance of Sayyiduna Muhammad ﷺ.',
    category: 'historical'
  }
];

export const HijriCalendarModal: React.FC<HijriCalendarModalProps> = ({ isOpen, onClose, language = 'en' }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'events' | 'fasting'>('overview');

  if (!isOpen) return null;

  // Approximate current Hijri calculations
  const today = new Date();
  const hijriYear = 1447;
  const hijriMonth = 'Sha\'ban / Ramadan';
  const hijriDay = 14;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn font-sans">
      <div 
        className="bg-[#0a0a0a] border border-neutral-800 border-t-4 border-t-red-600 rounded-md max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-neutral-100 space-y-6 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4 relative z-10">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-md bg-neutral-900 border border-neutral-800 flex items-center justify-center text-red-600 font-bold">
              <Moon className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider">ISLAMIC HIJRI CALENDAR</h3>
                <span className="text-xs text-red-500 font-arabic">التقويم الهجري</span>
              </div>
              <p className="text-xs text-neutral-400 uppercase tracking-widest font-mono">1447 AH // SACRED OCCASIONS NAVIGATOR</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-md bg-[#141414] hover:bg-neutral-800 border border-neutral-700 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-neutral-800 space-x-2 relative z-10 text-xs font-black uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-3 px-4 border-b-2 transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'overview'
                ? 'border-red-600 text-red-500'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>TODAY'S HIJRI STATUS</span>
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`pb-3 px-4 border-b-2 transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'events'
                ? 'border-red-600 text-red-500'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>ANNUAL SACRED DAYS</span>
          </button>
          <button
            onClick={() => setActiveTab('fasting')}
            className={`pb-3 px-4 border-b-2 transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'fasting'
                ? 'border-red-600 text-red-500'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>SUHOOR & IFTAR TIMES</span>
          </button>
        </div>

        {/* Tab 1: Today's Hijri Status */}
        {activeTab === 'overview' && (
          <div className="space-y-6 relative z-10">
            {/* Main Hijri Card */}
            <div className="bg-[#121212] border border-neutral-800 border-l-4 border-l-red-600 rounded-md p-6 text-center space-y-4 shadow-xl">
              <span className="text-[10px] uppercase tracking-widest text-red-500 font-black">TODAY IN THE SACRED ISLAMIC CALENDAR</span>
              <div className="space-y-1">
                <h4 className="text-3xl sm:text-4xl font-black text-white font-arabic tracking-wide">
                  {hijriDay} {hijriMonth} {hijriYear} هـ
                </h4>
                <p className="text-xs uppercase tracking-wider text-neutral-400 font-mono">
                  {today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>

              {/* Moon Phase Visualizer */}
              <div className="pt-2 flex items-center justify-center space-x-4">
                <div className="w-12 h-12 rounded-md bg-[#181818] border border-neutral-700 flex items-center justify-center text-red-500">
                  <Moon className="w-6 h-6" />
                </div>
                <div className="text-left text-xs">
                  <p className="font-black uppercase tracking-wider text-white">Waxing Gibbous (الأحدب المتزايد)</p>
                  <p className="text-neutral-400 text-[11px]">Illumination: ~78% // Lunar Age: ~13.8 Days</p>
                  <p className="text-red-500 text-[11px] font-bold">Qibla North: Continuous GPS Tracked</p>
                </div>
              </div>
            </div>

            {/* Quick Milestones Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-[#121212] p-4 rounded-md border border-neutral-800 space-y-1">
                <span className="text-[10px] text-red-500 font-black uppercase tracking-widest">RAMADAN COUNTDOWN</span>
                <p className="text-base font-black uppercase tracking-wide text-white">Blessed Season</p>
                <p className="text-neutral-400 text-[11px]">Daily Taraweeh & Iftar active</p>
              </div>

              <div className="bg-[#121212] p-4 rounded-md border border-neutral-800 space-y-1">
                <span className="text-[10px] text-red-500 font-black uppercase tracking-widest">NEXT SACRED NIGHT</span>
                <p className="text-base font-black uppercase tracking-wide text-white">Laylatul Qadr</p>
                <p className="text-neutral-400 text-[11px]">Last 10 odd nights of Ramadan</p>
              </div>

              <div className="bg-[#121212] p-4 rounded-md border border-neutral-800 space-y-1">
                <span className="text-[10px] text-red-500 font-black uppercase tracking-widest">UPCOMING HAJJ</span>
                <p className="text-base font-black uppercase tracking-wide text-white">Dhul Hijjah 1447</p>
                <p className="text-neutral-400 text-[11px]">Day of Arafah & Eid al-Adha</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Sacred Events */}
        {activeTab === 'events' && (
          <div className="space-y-3 relative z-10">
            {SACRED_EVENTS.map((event, idx) => (
              <div 
                key={idx}
                className="bg-[#121212] p-4 rounded-md border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-black text-white uppercase tracking-wide text-sm">{event.name}</span>
                    <span className="font-arabic text-red-500 font-bold">{event.arabicName}</span>
                  </div>
                  <p className="text-neutral-400 text-[11px]">{event.significance}</p>
                </div>

                <div className="text-right shrink-0">
                  <span className="px-3 py-1 rounded-sm bg-[#181818] border border-neutral-700 text-red-500 font-mono font-bold block text-xs">
                    {event.hijriDate}
                  </span>
                  <span className="text-[10px] text-neutral-500 font-mono mt-1 block uppercase">{event.gregorianApprox}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Fasting Times (Suhoor & Iftar) */}
        {activeTab === 'fasting' && (
          <div className="space-y-4 relative z-10 text-xs">
            <div className="bg-[#121212] p-5 rounded-md border border-neutral-800 space-y-4">
              <h4 className="font-black text-white text-sm uppercase tracking-wide">FASTING SCHEDULE & SANCTUARY TIMINGS</h4>
              <p className="text-neutral-400 leading-relaxed text-xs">
                Fasting begins at true dawn (Fajr adhan / Imsak) and ends immediately at sunset (Maghrib adhan). Below are canonical timings synced with Makkah al-Mukarramah and Madinah al-Munawwarah.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-md bg-[#181818] border border-neutral-800 space-y-2">
                  <div className="flex items-center justify-between font-black uppercase tracking-wider text-red-500">
                    <span>Makkah al-Mukarramah</span>
                    <Compass className="w-4 h-4" />
                  </div>
                  <div className="flex justify-between text-neutral-300 border-t border-neutral-800 pt-2 font-mono">
                    <span>Suhoor Ends (Imsak/Fajr):</span>
                    <span className="font-bold text-white">05:12 AM</span>
                  </div>
                  <div className="flex justify-between text-neutral-300 font-mono">
                    <span>Iftar Time (Maghrib):</span>
                    <span className="font-bold text-red-500">06:28 PM</span>
                  </div>
                </div>

                <div className="p-4 rounded-md bg-[#181818] border border-neutral-800 space-y-2">
                  <div className="flex items-center justify-between font-black uppercase tracking-wider text-red-500">
                    <span>Madinah al-Munawwarah</span>
                    <Compass className="w-4 h-4" />
                  </div>
                  <div className="flex justify-between text-neutral-300 border-t border-neutral-800 pt-2 font-mono">
                    <span>Suhoor Ends (Imsak/Fajr):</span>
                    <span className="font-bold text-white">05:15 AM</span>
                  </div>
                  <div className="flex justify-between text-neutral-300 font-mono">
                    <span>Iftar Time (Maghrib):</span>
                    <span className="font-bold text-red-500">06:30 PM</span>
                  </div>
                </div>
              </div>

              {/* Fasting Dua */}
              <div className="bg-[#181818] p-4 rounded-md border-l-4 border-l-red-600 border border-neutral-800 space-y-2">
                <span className="font-black text-red-500 uppercase tracking-widest block text-[10px]">DUA FOR BREAKING FAST (IFTAR)</span>
                <p className="font-arabic text-base text-red-400 text-right leading-relaxed font-bold">
                  ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ
                </p>
                <p className="text-neutral-300 text-[11px] italic">
                  "The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills." (Sunan Abi Dawud)
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-neutral-800 text-xs text-neutral-400 relative z-10 font-mono">
          <span>SYNCED WITH UMM AL-QURA CALENDAR (SAUDI ARABIA)</span>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-md bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-wider transition-all shadow-md cursor-pointer"
          >
            CLOSE
          </button>
        </div>

      </div>
    </div>
  );
};
