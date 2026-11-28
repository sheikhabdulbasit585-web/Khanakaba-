import React, { useState } from 'react';
import { BookOpen, Volume2, VolumeX, Copy, Check, Sparkles, Heart, Bookmark, ArrowRight } from 'lucide-react';
import { PortalId, Language } from '../types';

export interface AyahItem {
  surahNumber: number;
  surahNameArabic: string;
  surahNameEnglish: string;
  ayahNumber: number;
  arabicText: string;
  englishTranslation: string;
  urduTranslation: string;
  audioUrl: string;
  theme: string;
  reflection: string;
}

const AYAH_COLLECTION: AyahItem[] = [
  {
    surahNumber: 2,
    surahNameArabic: 'سورة البقرة',
    surahNameEnglish: 'Surah Al-Baqarah',
    ayahNumber: 286,
    arabicText: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ',
    englishTranslation: 'Allah does not burden a soul beyond that it can bear. It will have [the consequence of] what [good] it has gained, and it will bear [the consequence of] what [evil] it has earned.',
    urduTranslation: 'اللہ تعالیٰ کسی جان کو اس کی طاقت سے زیادہ تکلیف نہیں دیتا۔ جو نیکی اس نے کمائی وہ اسی کے لیے ہے اور جو برائی اس نے کمائی اس کا بوجھ اسی پر ہے۔',
    audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/293.mp3',
    theme: 'Divine Mercy & Comfort in Trials',
    reflection: 'Every difficulty you face has been measured by your Creator with infinite wisdom; you possess the strength endowed by Allah to overcome it.'
  },
  {
    surahNumber: 94,
    surahNameArabic: 'سورة الشرح',
    surahNameEnglish: 'Surah Ash-Sharh',
    ayahNumber: 5,
    arabicText: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    englishTranslation: 'For indeed, with hardship [will be] ease. Indeed, with hardship [will be] ease.',
    urduTranslation: 'پس یقیناً تنگی کے ساتھ آسانی ہے۔ بے شک تنگی کے ساتھ آسانی ہے۔',
    audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/6095.mp3',
    theme: 'Hope, Patience & Relief',
    reflection: 'Allah promises twice that ease accompanies every hardship. Relief is not just after trials, but woven into the very journey.'
  },
  {
    surahNumber: 2,
    surahNameArabic: 'سورة البقرة',
    surahNameEnglish: 'Surah Al-Baqarah',
    ayahNumber: 152,
    arabicText: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    englishTranslation: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
    urduTranslation: 'پس تم مجھے یاد رکھو، میں تمہیں یاد رکھوں گا، اور میرا شکر ادا کرو اور میری ناشکری نہ کرو۔',
    audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/159.mp3',
    theme: 'Dhikr, Gratitude & Connection',
    reflection: 'The King of the Universe promises to remember you the moment you remember Him in your heart and actions.'
  },
  {
    surahNumber: 3,
    surahNameArabic: 'سورة آل عمران',
    surahNameEnglish: 'Surah Ali Imran',
    ayahNumber: 139,
    arabicText: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ',
    englishTranslation: 'So do not weaken and do not grieve, and you will be superior if you are [true] believers.',
    urduTranslation: 'اور تم ہمت نہ ہارو اور نہ غمگین ہو، تم ہی غالب رہو گے اگر تم سچے مومن ہو۔',
    audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/432.mp3',
    theme: 'Courage, Resilience & Faith',
    reflection: 'True faith elevates the believer above despair and worldly sorrow. Hold fast to your principles and trust Allah’s divine plan.'
  },
  {
    surahNumber: 13,
    surahNameArabic: 'سورة الرعد',
    surahNameEnglish: 'Surah Ar-Ra’d',
    ayahNumber: 28,
    arabicText: 'الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    englishTranslation: 'Those who have believed and whose hearts are assured by the remembrance of Allah. Unquestionably, by the remembrance of Allah hearts are assured.',
    urduTranslation: 'وہ لوگ جو ایمان لائے اور جن کے دل اللہ کے ذکر سے سکون پاتے ہیں۔ سن لو! اللہ کے ذکر ہی سے دلوں کو اطمینان حاصل ہوتا ہے۔',
    audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/1735.mp3',
    theme: 'Peace of Heart & Tranquility',
    reflection: 'In a restless world, true serenity and peace are found exclusively in re-centering the soul upon its Creator.'
  }
];

interface DailyAyahSpotlightProps {
  setCurrentPortal: (portal: PortalId) => void;
  language?: Language;
}

export const DailyAyahSpotlight: React.FC<DailyAyahSpotlightProps> = ({ setCurrentPortal, language = 'en' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const ayah = AYAH_COLLECTION[currentIndex];

  const handleNextAyah = () => {
    if (audioElement) {
      audioElement.pause();
      setIsPlaying(false);
    }
    setCurrentIndex((prev) => (prev + 1) % AYAH_COLLECTION.length);
    setCopied(false);
    setIsBookmarked(false);
  };

  const toggleAudio = () => {
    if (isPlaying && audioElement) {
      audioElement.pause();
      setIsPlaying(false);
    } else {
      const audio = new Audio(ayah.audioUrl);
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => setIsPlaying(false);
      audio.play().catch(() => setIsPlaying(false));
      setAudioElement(audio);
      setIsPlaying(true);
    }
  };

  const handleCopy = () => {
    const text = `📖 AYAH OF THE DAY | آية اليوم
${ayah.surahNameEnglish} (${ayah.surahNumber}:${ayah.ayahNumber}) - ${ayah.surahNameArabic}

Arabic:
${ayah.arabicText}

English:
"${ayah.englishTranslation}"

Urdu:
${ayah.urduTranslation}

Reflection:
${ayah.reflection}

— ISLAMIC CONTENT FEATURES Platform`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/40 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden space-y-6">
      
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-900/60 pb-4 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-wide">Ayah of the Day</h3>
              <span className="text-xs text-amber-400 font-arabic font-medium">آيَةُ الْيَوْمِ</span>
            </div>
            <p className="text-xs text-slate-400">{ayah.surahNameEnglish} · Verse {ayah.ayahNumber} ({ayah.theme})</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={toggleAudio}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
              isPlaying
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-900 border border-emerald-800 text-emerald-300 hover:text-white hover:bg-emerald-950'
            }`}
          >
            {isPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause Audio' : 'Listen Tilawat'}</span>
          </button>

          <button
            onClick={handleNextAyah}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-slate-300 hover:text-white text-xs font-medium transition-all"
            title="Next inspirational verse"
          >
            <span>Next Ayah →</span>
          </button>
        </div>
      </div>

      {/* Main Arabic Calligraphy Box */}
      <div className="bg-slate-950/70 border border-emerald-900/60 rounded-2xl p-6 sm:p-8 text-center sm:text-right space-y-3 relative z-10 shadow-inner">
        <div className="flex items-center justify-between text-xs text-amber-400/80 font-arabic border-b border-emerald-950 pb-2">
          <span>{ayah.surahNameArabic}</span>
          <span className="text-[11px] font-sans text-slate-400">{ayah.theme}</span>
        </div>
        <p className="font-arabic text-xl sm:text-2xl text-amber-200 leading-loose tracking-wide selection:bg-amber-400 selection:text-black">
          {ayah.arabicText}
        </p>
      </div>

      {/* Translations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10 text-xs">
        <div className="p-4 rounded-2xl bg-slate-950/50 border border-emerald-950 space-y-1">
          <span className="font-bold text-emerald-400 uppercase tracking-wider block">English Translation:</span>
          <p className="text-slate-200 leading-relaxed font-light">"{ayah.englishTranslation}"</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-950/50 border border-emerald-950 space-y-1 text-right">
          <span className="font-bold text-amber-400 font-arabic block">اردو ترجمہ:</span>
          <p className="font-arabic text-sm text-amber-100/90 leading-relaxed">{ayah.urduTranslation}</p>
        </div>
      </div>

      {/* Spiritual Reflection */}
      <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-4 flex items-start space-x-3 text-xs relative z-10">
        <Heart className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <span className="font-bold text-amber-300">Spiritual Wisdom & Daily Reflection:</span>
          <p className="text-slate-300 leading-relaxed">{ayah.reflection}</p>
        </div>
      </div>

      {/* Actions Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-900 relative z-10 text-xs">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white flex items-center space-x-1.5 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
            <span>{copied ? 'Copied' : 'Copy Ayah'}</span>
          </button>

          <button
            onClick={toggleBookmark}
            className={`px-3 py-1.5 rounded-xl border flex items-center space-x-1.5 transition-colors ${
              isBookmarked
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        <button
          onClick={() => {
            setCurrentPortal('quran');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-amber-400 font-bold hover:underline flex items-center space-x-1.5 transition-all group"
        >
          <span>Read Full Surah in Holy Quran Portal</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

    </div>
  );
};
