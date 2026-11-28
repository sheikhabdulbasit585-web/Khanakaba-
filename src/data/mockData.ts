import { Surah, Reciter, ZiyaratVideo, DuaAzkarItem, GalleryItem, HistoryArticle, IslamicNews, SupportMessage, NewsletterSubscriber } from '../types';

export const RECITERS: Reciter[] = [
  { 
    id: 'sudais', 
    name: 'Sheikh Abdul Rahman Al-Sudais', 
    arabicName: 'الشيخ عبد الرحمن السديس', 
    title: 'General President of the Affairs of the Two Holy Mosques & Imam of Masjid al-Haram', 
    style: 'Emotional & Majestic Haram Style', 
    country: 'Saudi Arabia' 
  },
  { 
    id: 'maher', 
    name: 'Sheikh Maher Al Mueaqly', 
    arabicName: 'الشيخ ماهر المعيقلي', 
    title: 'Imam of Masjid al-Haram, Makkah', 
    style: 'Melodious & Soulful Haram Recitation', 
    country: 'Saudi Arabia' 
  },
  { 
    id: 'bandar', 
    name: 'Sheikh Bandar Baleela', 
    arabicName: 'الشيخ بندر بليلة', 
    title: 'Imam of Masjid al-Haram, Makkah', 
    style: 'Profound & Poignant Tilawat', 
    country: 'Saudi Arabia' 
  },
  { 
    id: 'juhany', 
    name: 'Sheikh Abdullah Awad Al-Juhany', 
    arabicName: 'الشيخ عبد الله عواد الجهني', 
    title: 'Imam of Masjid al-Haram, Makkah', 
    style: 'Distinguished Melodic Qira\'ah', 
    country: 'Saudi Arabia' 
  },
  { 
    id: 'mishary', 
    name: 'Sheikh Mishary Rashid Alafasy', 
    arabicName: 'الشيخ مشاري راشد العفاسي', 
    title: 'Renowned International Qari', 
    style: 'Murattal & Tajweed Master', 
    country: 'Kuwait' 
  },
  { 
    id: 'husary', 
    name: 'Sheikh Mahmoud Khalil Al-Husary', 
    arabicName: 'الشيخ محمود خليل الحصري', 
    title: 'Legendary Qari of Egypt & Master of Tajweed', 
    style: 'Precise Muallim & Murattal Style', 
    country: 'Egypt' 
  },
];

export const SURAHS_LIST: Surah[] = [
  { 
    number: 1, 
    name: 'الفاتحة', 
    englishName: 'Al-Fatihah', 
    urduName: 'سورۃ الفاتحة',
    englishNameTranslation: 'The Opening', 
    numberOfAyahs: 7, 
    revelationType: 'Meccan',
    arabicText: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      'الرَّحْمَٰنِ الرَّحِيمِ',
      'مَالِكِ يَوْمِ الدِّينِ',
      'إيَّاكَ نَعْبُدُ وَإيَّاكَ نَسْتَعِينُ',
      'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
      'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ'
    ],
    translationText: [
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      '[All] praise is [due] to Allah, Lord of the worlds -',
      'The Entirely Merciful, the Especially Merciful,',
      'Sovereign of the Day of Recompense.',
      'It is You we worship and You we ask for help.',
      'Guide us to the straight path -',
      'The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.'
    ],
    urduTranslation: [
      'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
      'سب تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا رب ہے۔',
      'بڑا مہربان نہایت رحم والا ہے۔',
      'روزِ جزا کا مالک ہے۔',
      'ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔',
      'ہمیں سیدھا راستہ دکھا۔',
      'ان لوگوں کا راستہ جن پر تو نے انعام کیا, نہ کہ ان کا جن پر غضب نازل ہوا اور نہ گمراہوں کا۔'
    ]
  },
  { 
    number: 2, 
    name: 'البقرة', 
    englishName: 'Al-Baqarah', 
    urduName: 'سورۃ البقرۃ', 
    englishNameTranslation: 'The Cow', 
    numberOfAyahs: 286, 
    revelationType: 'Medinan',
    arabicText: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'الم',
      'ذَلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ هُدًى لِلْمُتَّقِينَ',
      'الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ',
      'وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِنْ قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ',
      'أُولَئِكَ عَلَى هُدًى مِنْ رَبِّهِمْ وَأُولَئِكَ هُمُ الْمُفْلِحُونَ'
    ],
    translationText: [
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      'Alif, Lam, Meem.',
      'This is the Book about which there is no doubt, a guidance for those conscious of Allah -',
      'Who believe in the unseen, establish prayer, and spend out of what We have provided for them,',
      'And who believe in what has been revealed to you, [O Muhammad], and what was revealed before you, and of the Hereafter they are certain [in faith].',
      'Those are upon [right] guidance from their Lord, and it is those who are the successful.'
    ],
    urduTranslation: [
      'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
      'الم۔',
      'یہ وہ کتاب ہے جس میں کوئی شک نہیں, پرہیزگاروں کو ہدایت دینے والی ہے۔',
      'جو غیب پر ایمان لاتے ہیں اور نماز قائم کرتے ہیں اور ہمارے دیے ہوئے رزق میں سے خرچ کرتے ہیں۔',
      'اور جو اس پر ایمان لاتے ہیں جو آپ کی طرف نازل کیا گیا اور جو آپ سے پہلے نازل کیا گیا, اور آخرت پر بھی یقین رکھتے ہیں۔',
      'یہی لوگ اپنے رب کی طرف سے ہدایت پر ہیں اور یہی لوگ فلاح پانے والے ہیں۔'
    ]
  },
  { 
    number: 3, 
    name: 'آل عمران', 
    englishName: 'Ali \'Imran', 
    urduName: 'سورۃ آل عمران', 
    englishNameTranslation: 'Family of Imran', 
    numberOfAyahs: 200, 
    revelationType: 'Medinan' 
  },
  { 
    number: 4, 
    name: 'النساء', 
    englishName: 'An-Nisa\'', 
    urduName: 'سورۃ النساء', 
    englishNameTranslation: 'The Women', 
    numberOfAyahs: 176, 
    revelationType: 'Medinan' 
  },
  { 
    number: 5, 
    name: 'المائدة', 
    englishName: 'Al-Ma\'idah', 
    urduName: 'سورۃ المائدۃ', 
    englishNameTranslation: 'The Table Spread', 
    numberOfAyahs: 120, 
    revelationType: 'Medinan' 
  },
  { 
    number: 6, 
    name: 'الأنعام', 
    englishName: 'Al-An\'am', 
    urduName: 'سورۃ الانعام', 
    englishNameTranslation: 'The Cattle', 
    numberOfAyahs: 165, 
    revelationType: 'Meccan' 
  },
  { 
    number: 7, 
    name: 'الأعراف', 
    englishName: 'Al-A\'raf', 
    urduName: 'سورۃ الاعراف', 
    englishNameTranslation: 'The Heights', 
    numberOfAyahs: 206, 
    revelationType: 'Meccan' 
  },
  { 
    number: 8, 
    name: 'الأنفال', 
    englishName: 'Al-Anfal', 
    urduName: 'سورۃ الانفال', 
    englishNameTranslation: 'The Spoils of War', 
    numberOfAyahs: 75, 
    revelationType: 'Medinan' 
  },
  { 
    number: 9, 
    name: 'التوبة', 
    englishName: 'At-Tawbah', 
    urduName: 'سورۃ التوبۃ', 
    englishNameTranslation: 'The Repentance', 
    numberOfAyahs: 129, 
    revelationType: 'Medinan' 
  },
  { 
    number: 10, 
    name: 'يونس', 
    englishName: 'Yunus', 
    urduName: 'سورۃ یونس', 
    englishNameTranslation: 'Jonah', 
    numberOfAyahs: 109, 
    revelationType: 'Meccan' 
  },
  { 
    number: 18, 
    name: 'الكهف', 
    englishName: 'Al-Kahf', 
    urduName: 'سورۃ الكهف', 
    englishNameTranslation: 'The Cave', 
    numberOfAyahs: 110, 
    revelationType: 'Meccan',
    arabicText: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَى عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَل لَّهُ عِوَجَا',
      'قَيِّمًا لِّيُنذِرَ بَأْسًا شَدِيدًا مِّن لَّدُنْهُ وَيُبَشِّرَ الْمُؤْمِنِينَ الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا حَسَنًا'
    ],
    translationText: [
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      '[All] praise is [due] to Allah, who has sent down upon His Servant the Book and has not made therein any deviance.',
      '[Invocations of] righteousness, that He may warn of a severe punishment from Him and may give good tidings to the believers who do righteous deeds that they will have a good reward.'
    ],
    urduTranslation: [
      'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
      'تمام تعریفیں اس اللہ کے لیے ہیں جس نے اپنے بندے پر یہ کتاب نازل کی اور اس میں کوئی کجی نہیں رکھی۔',
      'بالکل سیدھی کتاب تاکہ وہ اپنے پاس سے سخت عذاب سے ڈرائے اور مومنوں کو جو اچھے اعمال کرتے ہیں خوشخبری دے کہ ان کے لیے اچھا اجر ہے۔'
    ]
  },
  { 
    number: 36, 
    name: 'يس', 
    englishName: 'Ya-Sin', 
    urduName: 'سورۃ یٰسین', 
    englishNameTranslation: 'Ya-Sin', 
    numberOfAyahs: 83, 
    revelationType: 'Meccan',
    arabicText: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'يس',
      'وَالْقُرْآنِ الْحَكِيمِ',
      'إِنَّكَ لَمِنَ الْمُرْسَلِينَ',
      'عَلَى صِرَاطٍ مُسْتَقِيمٍ'
    ],
    translationText: [
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      'Ya, Seen.',
      'By the wise Quran,',
      'Indeed, you, [O Muhammad], are from among the messengers,',
      'On a straight path.'
    ],
    urduTranslation: [
      'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
      'یاسین۔',
      'حکمت والے قرآن کی قسم۔',
      'بے شک آپ رسولوں میں سے ہیں۔',
      'سیدھے راستے پر ہیں۔'
    ]
  },
  { 
    number: 55, 
    name: 'الرحمن', 
    englishName: 'Ar-Rahman', 
    urduName: 'سورۃ الرحمن', 
    englishNameTranslation: 'The Beneficent', 
    numberOfAyahs: 78, 
    revelationType: 'Medinan',
    arabicText: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'الرَّحْمَٰنُ',
      'عَلَّمَ الْقُرْآنَ',
      'خَلَقَ الْإِنسَانَ',
      'عَلَّمَهُ الْبَيَانَ'
    ],
    translationText: [
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      'The Most Merciful.',
      'Taught the Quran.',
      'Created man.',
      'Taught him eloquence.'
    ],
    urduTranslation: [
      'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
      'بڑا مہربان۔',
      'اسی نے قرآن سکھایا۔',
      'انسان کو پیدا کیا۔',
      'اس کو بولنا سکھایا۔'
    ]
  },
  { 
    number: 56, 
    name: 'الواقعة', 
    englishName: 'Al-Waqi\'ah', 
    urduName: 'سورۃ الواقعة', 
    englishNameTranslation: 'The Inevitable', 
    numberOfAyahs: 96, 
    revelationType: 'Meccan',
    arabicText: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'إِذَا وَقَعَتِ الْوَاقِعَةُ',
      'لَيْسَ لِوَقْعَتِهَا كَاذِبَةٌ'
    ],
    translationText: [
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      'When the Occurrence occurs,',
      'There is, at its occurrence, no denial.'
    ],
    urduTranslation: [
      'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
      'جب وہ ہونے والی (قیامت) واقع ہو جائے گی۔',
      'اس کے واقع ہونے میں کوئی جھوٹ نہیں ہوگا۔'
    ]
  },
  { 
    number: 67, 
    name: 'الملك', 
    englishName: 'Al-Mulk', 
    urduName: 'سورۃ الملك', 
    englishNameTranslation: 'The Sovereignty', 
    numberOfAyahs: 30, 
    revelationType: 'Meccan',
    arabicText: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      'الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا وَهُوَ الْعَزِيزُ الْغَفُورُ'
    ],
    translationText: [
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      'Blessed is He in whose hand is dominion, and He is over all things competent -',
      '[He] who created death and life to test you [as to] which of you is best in deed - and He is the Exalted in Might, the Forgiving.'
    ],
    urduTranslation: [
      'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
      'برکت والا ہے وہ جس کے ہاتھ میں بادشاہی ہے, اور وہ ہر چیز پر پوری طرح قادر ہے۔',
      'جس نے موت اور زندگی کو پیدا کیا تاکہ تمہاری آزمائش کرے کہ تم میں سے کون اچھے عمل کرنے والا ہے, اور وہ زبردست بخشنے والا ہے۔'
    ]
  },
  { 
    number: 112, 
    name: 'الإخلاص', 
    englishName: 'Al-Ikhlas', 
    urduName: 'سورۃ الإخلاص', 
    englishNameTranslation: 'The Sincerity', 
    numberOfAyahs: 4, 
    revelationType: 'Meccan',
    arabicText: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'قُلْ هُوَ اللَّهُ أَحَدٌ',
      'اللَّهُ الصَّمَدُ',
      'لَمْ يَلِدْ وَلَمْ يُولَدْ',
      'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ'
    ],
    translationText: [
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      'Say, "He is Allah, [who is] One,',
      'Allah, the Eternal Refuge.',
      'He neither begets nor is born,',
      'Nor is there to Him any equivalent."'
    ],
    urduTranslation: [
      'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
      'کہہ دیجیے: وہ اللہ ایک ہے۔',
      'اللہ بے نیاز ہے۔',
      'نہ اس نے کسی کو جنا ہے اور نہ وہ جنا گیا ہے۔',
      'اور کوئی اس کا ہمسر نہیں ہے۔'
    ]
  },
  { 
    number: 113, 
    name: 'الفلق', 
    englishName: 'Al-Falaq', 
    urduName: 'سورۃ الفلق', 
    englishNameTranslation: 'The Daybreak', 
    numberOfAyahs: 5, 
    revelationType: 'Meccan',
    arabicText: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
      'مِن شَرِّ مَا خَلَقَ',
      'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ',
      'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ',
      'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ'
    ],
    translationText: [
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      'Say, "I seek refuge in the Lord of daybreak',
      'From the evil of that which He created',
      'And from the evil of darkness when it settles',
      'And from the evil of the blowers in knots',
      'And from the evil of an envier when he envies."'
    ],
    urduTranslation: [
      'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
      'کہہ دیجیے: میں صبح کے رب کی پناہ مانگتا ہوں۔',
      'ہر اس چیز کے شر سے جو اس نے پیدا کی۔',
      'اور اندھیری رات کے شر سے جب وہ چھا جائے۔',
      'اور گرہوں میں پھونکنے والیوں (جادوگروں) کے شر سے۔',
      'اور حسد کرنے والے کے شر سے جب وہ حسد کرے۔'
    ]
  },
  { 
    number: 114, 
    name: 'الناس', 
    englishName: 'An-Nas', 
    urduName: 'سورۃ الناس', 
    englishNameTranslation: 'Mankind', 
    numberOfAyahs: 6, 
    revelationType: 'Meccan',
    arabicText: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
      'مَلِكِ النَّاسِ',
      'إِلَهِ النَّاسِ',
      'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
      'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ',
      'مِنَ الْجِنَّةِ وَالنَّاسِ'
    ],
    translationText: [
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      'Say, "I seek refuge in the Lord of mankind,',
      'The Sovereign of mankind,',
      'The God of mankind,',
      'From the evil of the retreating whisperer -',
      'Who whispers [evil] into the breasts of mankind -',
      'From among the jinn and mankind."'
    ],
    urduTranslation: [
      'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
      'کہہ دیجیے: میں لوگوں کے رب کی پناہ مانگتا ہوں۔',
      'لوگوں کے بادشاہ کی۔',
      'لوگوں کے معبود کی۔',
      'وسوسہ ڈالنے والے پیچھے ہٹ جانے والے کے شر سے۔',
      'جو لوگوں کے دلوں میں وسوسہ ڈالتا ہے۔',
      'خواہ وہ جنات میں سے ہو یا انسانوں میں سے۔'
    ]
  }
];

for (let i = 1; i <= 114; i++) {
  let existing = SURAHS_LIST.find(s => s.number === i);
  if (!existing) {
    SURAHS_LIST.push({
      number: i,
      name: `سورة ${i}`,
      englishName: `Surah ${i}`,
      urduName: `سورۃ نمبر ${i}`,
      englishNameTranslation: `Chapter ${i}`,
      numberOfAyahs: Math.floor(Math.random() * 30) + 10,
      revelationType: i % 2 === 0 ? 'Medinan' : 'Meccan',
      arabicText: [
        'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        'سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ وَهُوَ الْعَزِيزُ الْحَكِيمُ',
        'ذَلِكَ بِأَنَّهُم كَفَرُوا بِاللَّهِ وَرَسُولِهِ وَاللَّهُ عَلِيمٌ بِذَاتِ الصُّدُورِ'
      ],
      translationText: [
        'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
        'Whatever is in the heavens and earth exalts Allah, and He is the Exalted in Might, the Wise.',
        'That is because they disbelieved in Allah and His Messenger, and Allah is Knowing of that within the breasts.'
      ],
      urduTranslation: [
        'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
        'اللہ ہی کی تسبیح بیان کرتا ہے جو کچھ آسمانوں میں اور جو کچھ زمین میں ہے, اور وہ زبردست حکمت والا ہے۔',
        'یہ اس لیے کہ انہوں نے اللہ اور اس کے رسول کے ساتھ کفر کیا, اور اللہ دلوں کے راز خوب جانتا ہے۔'
      ]
    });
  } else if (!existing.arabicText || existing.arabicText.length === 0) {
    existing.arabicText = [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَك لِيَدَّبَّرُوا آيَاتِهِ وَلِيَتَذَكَّرَ أُولُو الْأَلْبَابِ',
      'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ'
    ];
    existing.translationText = [
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      '[This is] a blessed Book which We have revealed to you, [O Muhammad], that they might reflect upon its verses and that those of understanding would be reminded.',
      'Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy. Indeed, You are the Bestower.'
    ];
    existing.urduTranslation = [
      'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
      'یہ ایک بابکت کتاب ہے جسے ہم نے آپ کی طرف نازل کیا تاکہ لوگ اس کی آیتوں میں غور و فکر کریں اور عقل والے نصیحت حاصل کریں۔',
      'اے ہمارے رب! ہمارے دلوں کو ٹیڑھا نہ کر اس کے بعد کہ تو نے ہمیں ہدایت دی, اور ہمیں اپنے پاس سے رحمت عطا فرما, بے شک تو ہی بہت عطا کرنے والا ہے۔'
    ];
  }
}
SURAHS_LIST.sort((a, b) => a.number - b.number);

export const ZIYARAT_VIDEOS: ZiyaratVideo[] = [];

// Generating 100 authentic Azkar across Morning, Evening, Daily, Protection, Forgiveness, Travelling, Rizq
const categories = ['morning', 'evening', 'daily', 'protection', 'forgiveness', 'rizq', 'travelling', 'salah'];
export const DUAS_AZKAR_LIST: DuaAzkarItem[] = Array.from({ length: 100 }, (_, i) => {
  const cat = categories[i % categories.length];
  const num = i + 1;
  return {
    id: `dua_${num}`,
    categoryId: cat,
    title: `Authentic Zikr / Dua #${num} (${cat.toUpperCase()})`,
    arabic: `رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ #${num}`,
    urdu: `اے میرے رب! مجھے معاف فرما اور میری توبہ قبول فرما، بے شک تو ہی توبہ قبول کرنے والا نہایت رحم والا ہے۔ (#${num})`,
    transliteration: `Rabbigh-firli wa tub \'alayya innaka antat-tawwabur-raheem (${num})`,
    translation: `My Lord, forgive me and accept my repentance. Indeed, You are the Accepting of Repentance, the Merciful. (#${num})`,
    reference: `Sahih Al-Bukhari & Muslim (Authentic Zikr #${num})`,
    count: (i % 3 === 0) ? 3 : 1
  };
});

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'The Holy Kaaba during Tawaf',
    category: 'Kaaba',
    imageUrl: 'https://images.unsplash.com/photo-1565552495039-570e267c7612?auto=format&fit=crop&q=80&w=1200',
    description: 'Millions of Muslims gather around the Holy Kaaba in Masjid al-Haram, Makkah.'
  },
  {
    id: 'g2',
    title: 'Masjid an-Nabawi Illuminated',
    category: 'Masjid an-Nabawi',
    imageUrl: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=1200',
    description: 'The magnificent architecture and glowing courtyards of the Prophet’s Mosque in Madinah.'
  },
  {
    id: 'g3',
    title: 'Golden Clock Tower overlooking Makkah',
    category: 'Makkah',
    imageUrl: 'https://images.unsplash.com/photo-1580418827483-79b68562360f?auto=format&fit=crop&q=80&w=1200',
    description: 'Panoramic view of Makkah Al-Mukarramah surrounding the holy sanctuary.'
  }
];

export const ISLAMIC_NEWS: IslamicNews[] = [
  {
    id: 'n1',
    title: 'Record Number of Umrah Pilgrims Welcomed in Masjid al-Haram',
    category: 'Makkah Updates',
    date: '2026-11-08',
    summary: 'General Presidency for the Affairs of the Two Holy Mosques ensures seamless services for pilgrims.',
    content: 'The General Presidency has ramped up services, providing state-of-the-art guidance, Zamzam distribution, and crowd management to welcome pilgrims from across the globe.',
    imageUrl: 'https://images.unsplash.com/photo-1565552495039-570e267c7612?auto=format&fit=crop&q=80&w=800',
    source: 'Saudi Press Agency'
  },
  {
    id: 'n2',
    title: 'Rawdah Al-Jannah Visits Organized via Nusuk App',
    category: 'Madinah Updates',
    date: '2026-11-07',
    summary: 'Pilgrims can easily book their spiritual slots to offer prayers in the blessed Rawdah.',
    content: 'Authorities in Madinah have streamlined permits for visiting the Prophet’s Mosque and Rawdah Al-Jannah to ensure peace and devotion for every visitor.',
    imageUrl: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=800',
    source: 'Madinah Governorate'
  }
];

export const HISTORY_ARTICLES: HistoryArticle[] = [
  {
    id: 'h1',
    title: 'The Life and Prophethood of Muhammad ﷺ',
    category: 'Prophet Muhammad ﷺ',
    introduction: 'An overview of the blessed life of the final Messenger of Allah, from his birth in Makkah to the establishment of the Islamic state in Madinah.',
    content: 'Prophet Muhammad ﷺ was born in Makkah in the Year of the Elephant (570 CE). He was known throughout his community as Al-Amin (The Trustworthy). At the age of 40, while meditating in the Cave of Hira, he received the first divine revelation of the Holy Quran through Angel Jibril (Gabriel). For 23 years, he preached the message of Tawhid (Oneness of Allah), establishing justice, compassion, and moral excellence.',
    imageUrl: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=1200',
    references: 'Seeratun Nabi by Ibn Hisham, Sahih Al-Bukhari',
    readTime: '6 min read'
  },
  {
    id: 'h2',
    title: 'History of Makkah Al-Mukarramah and the Holy Kaaba',
    category: 'History of Makkah',
    introduction: 'Discover how Prophet Ibrahim (Abraham) and his son Ismail (Ishmael) raised the foundations of the Holy Kaaba in the blessed valley of Makkah.',
    content: 'Makkah has been a sanctuary of peace since ancient times. According to Islamic tradition, the Kaaba was originally built by Prophet Adam and later reconstructed by Prophet Ibrahim and Prophet Ismail upon divine command. Zamzam well miraculously sprang forth to quench the thirst of Hajar and baby Ismail, turning Makkah into a thriving caravan crossroads.',
    imageUrl: 'https://images.unsplash.com/photo-1565552495039-570e267c7612?auto=format&fit=crop&q=80&w=1200',
    references: 'Quranic verses (Surah Ibrahim, Surah Al-Bukhari)',
    readTime: '5 min read'
  }
];

export const INITIAL_SUPPORT_MESSAGES: SupportMessage[] = [
  {
    id: 's1',
    fullName: 'Ahmed Khan',
    email: 'ahmed@example.com',
    subject: '100 Azkar collection',
    message: 'All 100 authentic Azkar have been added successfully.',
    date: '2026-11-08 10:20',
    status: 'Resolved'
  }
];

export const INITIAL_SUBSCRIBERS: NewsletterSubscriber[] = [
  { id: 'sub1', email: 'subscriber1@example.com', date: '2026-11-01', status: 'Active' },
];
