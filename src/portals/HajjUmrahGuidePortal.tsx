import React, { useState } from 'react';
import { 
  Compass, CheckCircle2, BookOpen, MapPin, Sparkles, Shield, 
  CheckSquare, Square, Award, Heart, ArrowRight, Download, Info 
} from 'lucide-react';

export const HajjUmrahGuidePortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'umrah' | 'hajj' | 'checklist' | 'duas'>('umrah');
  
  // Interactive Checklist State
  const [checklist, setChecklist] = useState<{ id: string; task: string; category: string; checked: boolean }[]>([
    { id: 'c1', task: 'Ihram Garments (2 white seamless sheets for men, modest attire for women)', category: 'Clothing', checked: true },
    { id: 'c2', task: 'Valid Passport, Visa, and Hotel Confirmations', category: 'Documentation', checked: true },
    { id: 'c3', task: 'Hajj/Umrah Guidebook & Quran Pocket Edition', category: 'Books', checked: false },
    { id: 'c4', task: 'Comfortable Walking Sandals / Slippers', category: 'Footwear', checked: true },
    { id: 'c5', task: 'Waist Pouch / Money Belt for passport and money', category: 'Accessories', checked: false },
    { id: 'c6', task: 'Unscented Soap, Shampoo, and Personal Hygiene Kit', category: 'Toiletries', checked: false },
    { id: 'c7', task: 'Medications and First-Aid Essentials', category: 'Health', checked: true },
    { id: 'c8', task: 'Reusable Water Bottle for Zamzam', category: 'Accessories', checked: false },
  ]);

  const toggleChecklist = (id: string) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const umrahSteps = [
    {
      step: 1,
      title: 'Entering Ihram at the Miqat',
      desc: 'Before crossing the Miqat boundary, pilgrims perform Ghusl (ritual bath), trim nails/hair, and wear Ihram garments while making the Niyyah (intention) for Umrah and reciting the Talbiyah: "Labbayka Allahumma Labbayk..."',
      location: 'Miqat Station (e.g., Dhul Hulayfah / Al-Juhfah)'
    },
    {
      step: 2,
      title: 'Performing Tawaf around the Holy Kaaba',
      desc: 'Upon entering Masjid al-Haram, perform 7 counter-clockwise circuits around the Holy Kaaba, starting from the Black Stone (Rajar al-Aswad) by kissing, touching, or pointing towards it while saying "Bismillahi Allahu Akbar."',
      location: 'Masjid al-Haram (Mataf)'
    },
    {
      step: 3,
      title: 'Praying 2 Rak\'ah behind Maqam Ibrahim',
      desc: 'After completing the 7 circuits of Tawaf, offer 2 voluntary Rak\'ah behind Maqam Ibrahim (or anywhere in the Haram if crowded), reciting Surah Al-Kafirun in the first unit and Surah Al-Ikhlas in the second.',
      location: 'Maqam Ibrahim'
    },
    {
      step: 4,
      title: 'Drinking Blessed Zamzam Water',
      desc: 'Proceed to the Zamzam wells inside Masjid al-Haram, drink the blessed water to your fill while facing the Kaaba, and make heartfelt dua for your health, faith, and hereafter.',
      location: 'Zamzam Drinking Stations'
    },
    {
      step: 5,
      title: 'Performing Sa\'i between Safa and Marwah',
      desc: 'Walk 7 alternating courses between the hills of Safa and Marwah, starting at Safa and ending at Marwah (total 7 trips). Jog between the green milestone markers for men.',
      location: 'Safa & Marwah Gallery'
    },
    {
      step: 6,
      title: 'Halq or Taqseer (Shaving or Trimming Hair)',
      desc: 'Upon completing Sa\'i, men either shave their heads entirely (Halq) or trim their hair evenly (Taqseer), while women trim a fingertip length of their hair. This concludes the Umrah rituals and exits Ihram.',
      location: 'Exit Precincts of Haram'
    }
  ];

  const hajjSteps = [
    {
      day: '8th Dhul-Hijjah (Day of Tarwiyah)',
      title: 'Journey to Mina',
      desc: 'Pilgrims enter Ihram for Hajj, arrive in Mina before Dhuhr, and offer Dhuhr, Asr, Maghrib, Isha, and Fajr prayers shortened (Qasr) but not combined.'
    },
    {
      day: '9th Dhul-Hijjah (The Day of Arafat)',
      title: 'Standing at Arafat (Rukn al-Azam)',
      desc: 'The pinnacle of Hajj. Pilgrims move to the plain of Arafat after sunrise, listen to the Khutbah at Masjid Namirah, and spend the entire afternoon in earnest dua, repentance, and remembrance until sunset.'
    },
    {
      day: '9th to 10th Night (Muzdalifah)',
      title: 'Overnight Stay at Muzdalifah',
      desc: 'After sunset at Arafat, pilgrims proceed to Muzdalifah, combine Maghrib and Isha prayers, collect 49 or 70 pebbles for stoning, and spend the night under the open sky.'
    },
    {
      day: '10th Dhul-Hijjah (Yawm al-Nahr)',
      title: 'Rami, Sacrifice, Halq & Tawaf al-Ifadah',
      desc: 'Throw 7 pebbles at Jamrat al-Aqba (Big Pillar), perform the sacrificial slaughter (Qurbani), shave or trim hair (Halq/Taqseer), and return to Makkah to perform Tawaf al-Ifadah and Sa\'i.'
    },
    {
      day: '11th, 12th & 13th Dhul-Hijjah',
      title: 'Days of Tashreeq & Stoning the Jamarat',
      desc: 'Stay in Mina during these days, throwing 7 pebbles at each of the three Jamarat (Small, Medium, Big) after midday each day before completing the Farewell Tawaf (Tawaf al-Wada).'
    }
  ];

  const essentialDuas = [
    {
      title: 'The Talbiyah (Pilgrimage Anthem)',
      arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
      transliteration: 'Labbayka Allahumma Labbayk, Labbayka la shareeka laka Labbayk, Innal-hamda wan-ni\'mata laka wal-mulk, la shareeka lak.',
      translation: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Indeed, all praise, grace, and sovereignty belong to You. You have no partner.',
      reference: 'Sahih Al-Bukhari'
    },
    {
      title: 'Dua Between Yemeni Corner and Black Stone',
      arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
      transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina \'adhaban-nar.',
      translation: 'Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.',
      reference: 'Surah Al-Baqarah (2:201)'
    },
    {
      title: 'Dua Upon Sighting the Holy Kaaba',
      arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، فَحَيِّنَا رَبَّنَا بِالسَّلَامِ',
      transliteration: 'Allahumma anta as-salam wa minka as-salam, fa hayyina rabbana bi as-salam.',
      translation: 'O Allah, You are Peace and from You is Peace. Grant us life, O our Lord, in peace.',
      reference: 'Sunan Al-Bayhaqi'
    },
    {
      title: 'Dua at Mount Arafat',
      arabic: 'لَا إِلَهَ إِلَّا اللَّهَ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      transliteration: 'La ilaha illallahu wahdahu la shareeka lah, lahul-mulku wa lahul-hamdu wa huwa \'ala kulli shay\'in qadeer.',
      translation: 'There is no deity except Allah alone, without partner. To Him belongs dominion and praise, and He is over all things competent.',
      reference: 'Jami At-Tirmidhi'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-amber-900 p-8 md:p-12 text-white shadow-2xl border border-emerald-700/50">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-sm font-medium">
              <Compass className="w-4 h-4 text-amber-400" />
              <span>Complete Pilgrim Ritual Guide</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif text-amber-100">
              Hajj & Umrah Step-by-Step Guide
            </h1>
            <p className="text-emerald-100/90 text-base md:text-lg max-w-2xl leading-relaxed">
              Your comprehensive manual for performing Umrah and Hajj rituals correctly according to the Sunnah, featuring interactive checklists and essential supplications.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => setActiveTab('umrah')}
              className={`px-5 py-3 rounded-xl font-medium transition-all ${
                activeTab === 'umrah' ? 'bg-amber-500 text-emerald-950 font-bold shadow-lg' : 'bg-emerald-800/80 text-white hover:bg-emerald-700'
              }`}
            >
              Umrah Rituals
            </button>
            <button
              onClick={() => setActiveTab('hajj')}
              className={`px-5 py-3 rounded-xl font-medium transition-all ${
                activeTab === 'hajj' ? 'bg-amber-500 text-emerald-950 font-bold shadow-lg' : 'bg-emerald-800/80 text-white hover:bg-emerald-700'
              }`}
            >
              Hajj Rituals
            </button>
            <button
              onClick={() => setActiveTab('checklist')}
              className={`px-5 py-3 rounded-xl font-medium transition-all ${
                activeTab === 'checklist' ? 'bg-amber-500 text-emerald-950 font-bold shadow-lg' : 'bg-emerald-800/80 text-white hover:bg-emerald-700'
              }`}
            >
              Pilgrim Checklist
            </button>
            <button
              onClick={() => setActiveTab('duas')}
              className={`px-5 py-3 rounded-xl font-medium transition-all ${
                activeTab === 'duas' ? 'bg-amber-500 text-emerald-950 font-bold shadow-lg' : 'bg-emerald-800/80 text-white hover:bg-emerald-700'
              }`}
            >
              Essential Duas
            </button>
          </div>
        </div>
      </div>

      {/* Tab 1: Umrah Rituals */}
      {activeTab === 'umrah' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-emerald-100">
            <h2 className="text-2xl font-bold font-serif text-slate-900 mb-2">Step-by-Step Umrah Guide</h2>
            <p className="text-slate-600 text-sm">Follow these 6 essential steps in order to complete your Umrah pilgrimage successfully.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {umrahSteps.map((step) => (
              <div key={step.step} className="bg-white rounded-3xl p-6 shadow-xl border border-emerald-100 flex flex-col justify-between space-y-4 hover:border-emerald-500 transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm">
                      0{step.step}
                    </span>
                    <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                      {step.location}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-1.5" />
                  <span>Sunnah Verified Ritual</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Hajj Rituals */}
      {activeTab === 'hajj' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-emerald-100">
            <h2 className="text-2xl font-bold font-serif text-slate-900 mb-2">Step-by-Step Hajj Rituals (5 Days)</h2>
            <p className="text-slate-600 text-sm">The sacred journey of Hajj performed annually from 8th to 13th of Dhul-Hijjah.</p>
          </div>

          <div className="space-y-4">
            {hajjSteps.map((hajj, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-md border border-emerald-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                      {hajj.day}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 font-serif">{hajj.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{hajj.desc}</p>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Pilgrim Checklist */}
      {activeTab === 'checklist' && (
        <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 p-6 md:p-10 max-w-4xl mx-auto space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <h2 className="text-2xl font-bold font-serif text-slate-900">Interactive Pilgrim Packing Checklist</h2>
              <p className="text-slate-600 text-sm mt-1">Check off items as you pack for your blessed journey to Makkah and Madinah.</p>
            </div>
            <span className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              {checklist.filter(i => i.checked).length} of {checklist.length} Packed
            </span>
          </div>

          <div className="space-y-3">
            {checklist.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleChecklist(item.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  item.checked ? 'bg-emerald-50/60 border-emerald-300 text-slate-700' : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <button className="text-emerald-600 focus:outline-none">
                    {item.checked ? <CheckSquare className="w-6 h-6 fill-emerald-100 text-emerald-600" /> : <Square className="w-6 h-6 text-slate-400" />}
                  </button>
                  <span className={`text-sm font-medium ${item.checked ? 'line-through text-slate-500' : ''}`}>
                    {item.task}
                  </span>
                </div>
                <span className="px-3 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-semibold flex-shrink-0">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Essential Duas */}
      {activeTab === 'duas' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-emerald-100">
            <h2 className="text-2xl font-bold font-serif text-slate-900 mb-2">Essential Duas & Supplications for Pilgrims</h2>
            <p className="text-slate-600 text-sm">Memorize these authentic duas frequently recited during Tawaf, Sa\'i, and Arafat.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {essentialDuas.map((dua, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-6 shadow-xl border border-emerald-100 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-lg font-bold text-slate-900 font-serif">{dua.title}</h3>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                    {dua.reference}
                  </span>
                </div>

                <div className="bg-slate-950 p-6 rounded-2xl text-right border border-amber-500/30">
                  <p className="font-arabic text-xl sm:text-2xl text-amber-300 leading-loose">{dua.arabic}</p>
                </div>

                <div className="space-y-2 text-xs sm:text-sm">
                  <p className="text-emerald-800 font-medium italic">"{dua.transliteration}"</p>
                  <p className="text-slate-600 leading-relaxed">{dua.translation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
