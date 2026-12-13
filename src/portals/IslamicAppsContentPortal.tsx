import React, { useState } from 'react';
import { PortalId, Language } from '../types';
import { Sparkles, ExternalLink, ShieldCheck, Download, Star, BookOpen, Smartphone, QrCode, X } from 'lucide-react';

interface IslamicAppsContentPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
  language?: Language;
}

export const IslamicAppsContentPortal: React.FC<IslamicAppsContentPortalProps> = ({ setCurrentPortal }) => {
  const [showQrModal, setShowQrModal] = useState(false);
  const apkUrl = 'https://median.co/share/yeqoork#apk';

  const appsList = [
    {
      id: 'khanakaba-official-apk',
      title: 'PROJECT TAGDEED Official App (APK Download)',
      desc: 'Download the official PROJECT TAGDEED Android app package directly for 24/7 live Kaaba & Madinah streams, 114 Surahs, and prayer times.',
      link: apkUrl,
      category: 'Official App',
      rating: '5.0 ★',
      downloads: 'Official APK',
      badge: 'Official App APK'
    },
    {
      id: 'islamone',
      title: 'Quran-e-Majeed & IslamOne',
      desc: 'Complete Holy Quran with audio recitations, translations, and authentic Islamic content.',
      link: 'https://play.google.com/store/apps/details?id=com.atq.quranemajeedapp.org.islamone',
      category: 'Quran & Tilawat',
      rating: '4.9 ★',
      downloads: '1M+ Downloads',
      badge: 'Editor\'s Choice'
    },
    {
      id: 'muslimpro',
      title: 'Muslim Pro: Prayer Times & Quran',
      desc: 'Recognized by millions of Muslims worldwide as the most accurate prayer time and Azan application.',
      link: 'https://play.google.com/store/apps/details?id=com.bitsmedia.android.muslimpro',
      category: 'Prayer & Azan',
      rating: '4.8 ★',
      downloads: '100M+ Downloads',
      badge: 'Most Popular'
    },
    {
      id: 'hidayanoor',
      title: 'Hidayat Noor - Islamic App',
      desc: 'Authentic Islamic lectures, supplications, Naats, and spiritual reminders in high definition.',
      link: 'https://play.google.com/store/apps/details?id=com.hidayanoor.app',
      category: 'Islamic Content',
      rating: '4.7 ★',
      downloads: '500K+ Downloads',
      badge: 'Trending'
    },
    {
      id: 'islam360',
      title: 'Islam360 - Quran & Hadith Hub',
      desc: 'World renowned Islamic app with verified Quran, Hadith compendiums (Kutub al-Sittah), and Fiqh.',
      link: 'https://play.google.com/store/apps/details?id=com.islam360',
      category: 'Hadith & Research',
      rating: '4.9 ★',
      downloads: '10M+ Downloads',
      badge: 'Top Rated'
    },
    {
      id: 'lsarabic',
      title: 'Learn Arabic & Quranic Vocabulary',
      desc: 'Master Quranic Arabic grammar, root words, and vocabulary with interactive lessons.',
      link: 'https://play.google.com/store/apps/details?id=com.ls.arabic',
      category: 'Arabic Learning',
      rating: '4.6 ★',
      downloads: '1M+ Downloads',
      badge: 'Educational'
    },
    {
      id: 'easyquran',
      title: 'Easy Quran wa Hadith',
      desc: 'Simplified Quran translation, word-for-word analysis, and authentic Prophetic traditions.',
      link: 'https://play.google.com/store/apps/details?id=com.easyquranwahadees.shahzaibahmed.e_quran',
      category: 'Study & Translation',
      rating: '4.8 ★',
      downloads: '2M+ Downloads',
      badge: 'Verified'
    },
    {
      id: 'freealquran',
      title: 'Holy Quran (Al Quran Free)',
      desc: 'Ad-free elegant Quran app with multiple reciters, Tajweed guidance, and night reading mode.',
      link: 'https://play.google.com/store/apps/details?id=free.alquran.holyquran',
      category: 'Quran Majeed',
      rating: '4.9 ★',
      downloads: '5M+ Downloads',
      badge: 'Free & Ad-Free'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn font-sans">
      
      {/* Header Banner */}
      <div className="bg-[#0a0a0a] border border-neutral-800 border-t-4 border-t-red-600 rounded-md p-8 md:p-12 shadow-xl relative overflow-hidden text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center space-x-2 text-xs font-black uppercase tracking-widest text-red-500">
            <Smartphone className="w-4 h-4 text-red-600" />
            <span>AUTHENTIC ECOSYSTEM // GOOGLE PLAY & APK DOWNLOAD</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black tracking-widest uppercase font-sans text-white">
            ISLAMIC APPS & APK PORTAL
          </h1>

          <div className="h-1 w-20 bg-red-600" />

          <p className="text-xs sm:text-sm text-neutral-400 uppercase tracking-wide leading-relaxed font-medium">
            DISCOVER VERIFIED ISLAMIC APPLICATIONS OR SCAN THE QR CODE TO DOWNLOAD THE OFFICIAL ANDROID APK DIRECTLY TO YOUR MOBILE DEVICE.
          </p>
        </div>

        {/* QR Code Action Button */}
        <button
          onClick={() => setShowQrModal(true)}
          className="px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-widest flex items-center space-x-2.5 shadow-2xl shadow-amber-500/30 transition-all shrink-0 cursor-pointer"
        >
          <QrCode className="w-5 h-5 text-slate-950" />
          <span>Scan QR Code for APK</span>
        </button>
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {appsList.map((app, idx) => (
          <div
            key={app.id}
            className="bg-white dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 border-t-4 border-t-red-600 rounded-md p-6 shadow-sm hover:border-red-600 dark:hover:border-red-600 transition-all flex flex-col justify-between space-y-6 group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider">
                <span className="text-red-600 font-mono">
                  {`0${idx + 1} // ${app.category}`}
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700">
                  {app.badge}
                </span>
              </div>

              <h3 className="text-lg font-black text-neutral-900 dark:text-white uppercase tracking-wide group-hover:text-red-600 transition-colors">
                {app.title}
              </h3>

              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {app.desc}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
              <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 font-mono font-bold">
                <span>{app.rating}</span>
                <span>{app.downloads}</span>
              </div>

              {app.id === 'khanakaba-official-apk' ? (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setShowQrModal(true)}
                    className="py-3 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider shadow-md transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>QR Code</span>
                  </button>
                  <a
                    href={app.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider shadow-md transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>APK Link</span>
                  </a>
                </div>
              ) : (
                <a
                  href={app.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-widest shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>INSTALL FROM GOOGLE PLAY</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-6 text-center text-white">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                <QrCode className="w-5 h-5" />
                <span>Scan with Mobile Camera</span>
              </div>
              <button onClick={() => setShowQrModal(false)} className="p-2 rounded-xl bg-slate-950 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-white p-6 rounded-2xl inline-block shadow-inner mx-auto">
              {/* Interactive QR Visual representation */}
              <div className="w-48 h-48 bg-slate-950 rounded-xl flex flex-col items-center justify-center p-4 text-white space-y-3">
                <Smartphone className="w-16 h-16 text-amber-400 animate-pulse" />
                <p className="text-[10px] font-mono text-amber-300">PROJECT TAGDEED APK</p>
                <p className="text-[9px] text-slate-400">median.co/share/yeqoork#apk</p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-slate-300 leading-relaxed">
                Point your mobile phone camera at this QR code to instantly download and install the official APK package.
              </p>
              <a
                href={apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 hover:from-amber-400 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Open Direct APK Link</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
