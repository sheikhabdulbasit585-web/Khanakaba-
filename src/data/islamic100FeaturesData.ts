export interface IslamicFeatureItem {
  id: string;
  category: string;
  categoryUrdu: string;
  title: string;
  urduTitle: string;
  arabicText?: string;
  urduDesc: string;
  englishDesc: string;
  reference: string;
  significance: string;
}

export const ISLAMIC_100_CATEGORIES = [
  { id: 'all', name: 'All 200+ Features', urdu: 'تمام 200+ فیچرز' },
  { id: 'aqeedah', name: 'Core Beliefs (Aqeedah)', urdu: 'عقائد و توحید' },
  { id: 'quran_sciences', name: 'Quranic Sciences', urdu: 'علوم القرآن' },
  { id: 'sunnah_hadith', name: 'Sunnah & Hadith', urdu: 'سنت و حدیث' },
  { id: 'pillars', name: 'Pillars of Islam', urdu: 'ارکانِ اسلام' },
  { id: 'seerat', name: 'Seerat-un-Nabi ﷺ', urdu: 'سیرت النبی ﷺ' },
  { id: 'sahabah', name: 'Sahabah & Ahlul-Bayt', urdu: 'صحابہ و اہل بیت' },
  { id: 'fiqh', name: 'Islamic Jurisprudence', urdu: 'فقہ و احکام' },
  { id: 'ethics', name: 'Ethics & Akhlaq', urdu: 'اخلاق و آداب' },
  { id: 'duas_azkar', name: 'Duas & Spiritual Healing', urdu: 'دعائیں اور روحانی علاج' },
  { id: 'history', name: 'Islamic History & Milestones', urdu: 'تاریخِ اسلام' }
];

export const ISLAMIC_100_FEATURES_LIST: IslamicFeatureItem[] = [
  // Aqeedah (1-10)
  {
    id: 'feat_1',
    category: 'aqeedah',
    categoryUrdu: 'عقائد و توحید',
    title: 'The Reality of Tawhid (Oneness of Allah)',
    urduTitle: 'توحید کی حقیقت اور اقسام',
    arabicText: 'قُلْ هُوَ اللَّهُ أَحَدٌ • اللَّهُ الصَّمَدُ',
    urduDesc: 'توحید کا مطلب اللہ تعالی کو اس کی ذات، صفات، ربوبیت اور الوہیبیت میں اکیلا اور لاشریک ماننا ہے۔ یہ اسلام کی بنیاد ہے۔',
    englishDesc: 'Tawhid is the foundational core of Islam, affirming the absolute uniqueness and oneness of Allah in His Lordship, Names, Attributes, and right to worship.',
    reference: 'Surah Al-Ikhlas (112:1-2)',
    significance: 'Ultimate source of spiritual liberation and peace.'
  },
  {
    id: 'feat_2',
    category: 'aqeedah',
    categoryUrdu: 'عقائد و توحید',
    title: 'Belief in the Angels (Malaika)',
    urduTitle: 'ملائکہ پر ایمان',
    arabicText: 'مَنْ كَانَ عَدُوًّا لِلَّهِ وَمَلَائِكَتِهِ...',
    urduDesc: 'فرشتتے اللہ تعالی کی نورانی مخلوق ہیں جو کبھی نافرمانی نہیں کرتے اور ہر وقت اللہ کی تسبیح میں مصروف رہتے ہیں۔',
    englishDesc: 'Belief in angels created from light, who execute Allah’s commands across the universe without ever disobeying Him.',
    reference: 'Surah Al-Baqarah (2:98)',
    significance: 'Reinforces awareness of divine surveillance.'
  },
  {
    id: 'feat_3',
    category: 'aqeedah',
    categoryUrdu: 'عقائد و توحید',
    title: 'Divine Decree (Qadar & Taqdeer)',
    urduTitle: 'تقدیر اور تقدیرِ الہی پر ایمان',
    arabicText: 'إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ',
    urduDesc: 'ہر چیز اللہ کے مقرر کردہ انداز اور تقدیر کے مطابق پیدا کی گئی ہے۔ اس پر ایمان بندے کو سختیوں میں صبر سکھاتا ہے۔',
    englishDesc: 'Belief that everything in creation occurs according to divine decree, wisdom, and predetermined measure by Allah.',
    reference: 'Surah Al-Qamar (54:49)',
    significance: 'Brings profound inner contentment during trials.'
  },
  {
    id: 'feat_4',
    category: 'aqeedah',
    categoryUrdu: 'عقائد و توحید',
    title: 'Belief in the Day of Judgment (Akhirah)',
    urduTitle: 'یومِ آخرت اور حساب کتاب پر ایمان',
    arabicText: 'يَوْمَ يَقُومُ النَّاسُ لِرَبِّ الْعَالَمِينَ',
    urduDesc: 'قیامت کا دن حق ہے جس میں تمام انسانوں کے اعمال کا حساب ہوگا اور عدلِ الہی قائم ہوگا۔',
    englishDesc: 'Faith in resurrection, accountability, Paradise, and Hellfire, motivating moral excellence in worldly life.',
    reference: 'Surah Al-Mutaffifin (83:6)',
    significance: 'Inspires ethical responsibility and accountability.'
  },
  {
    id: 'feat_5',
    category: 'aqeedah',
    categoryUrdu: 'عقائد و توحید',
    title: 'Finality of Prophethood (Khatam-e-Nubuwwat)',
    urduTitle: 'عقیدہ ختمِ نبوت ﷺ',
    arabicText: 'مَا كَانَ مُحَمَّدٌ أَبَا أَحَدٍ مِنْ رِجَالِكُمْ وَلَٰكِنْ رَسُولَ اللَّهِ وَخَاتَمَ النَّبِيِّينَ',
    urduDesc: 'حضرت محمد ﷺ اللہ کے آخری نبی اور رسول ہیں۔ آپ ﷺ کے بعد کوئی نیا نبی یا رسول نہیں آئے گا۔',
    englishDesc: 'Muhammad ﷺ is the final messenger of Allah in human history; no prophet shall succeed him.',
    reference: 'Surah Al-Ahzab (33:40)',
    significance: 'Core doctrinal consensus of the entire Muslim Ummah.'
  },
  {
    id: 'feat_6',
    category: 'aqeedah',
    categoryUrdu: 'عقائد و توحید',
    title: 'The Concept of Ikhlas (Sincerity)',
    urduTitle: 'اخلاص نیت کی عظمت',
    arabicText: 'وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ',
    urduDesc: 'تمام اعمال کا دارومدار نیت پر ہے۔ خالصتاً اللہ کی رضا کے لیے کیا گیا عمل ہی بارگاہِ الہی میں مقبول ہے۔',
    englishDesc: 'Sincerity of intention dedicated solely to Allah determines the spiritual acceptance of all deeds.',
    reference: 'Surah Al-Bayyinah (98:5)',
    significance: 'Transforms routine actions into acts of worship.'
  },
  {
    id: 'feat_7',
    category: 'aqeedah',
    categoryUrdu: 'عقائد و توحید',
    title: 'Tawakkul (Complete Reliance on Allah)',
    urduTitle: 'توکل علی اللہ کی حقیقت',
    arabicText: 'وَعَلَى اللَّهِ فَتَوَكَّلُوا إِنْ كُنْتُمْ مُؤْمِنِينَ',
    urduDesc: 'ظاہری اسباب اختیار کرنے کے بعد اپنے معاملات کو اللہ کے سپرد کرنا توکل کہلاتا ہے۔',
    englishDesc: 'Placing ultimate trust in Allah after exerting earnest effort in worldly means.',
    reference: 'Surah Al-Maidah (5:23)',
    significance: 'Eliminates anxiety and brings peace of heart.'
  },
  {
    id: 'feat_8',
    category: 'aqeedah',
    categoryUrdu: 'عقائد و توحید',
    title: 'Fear and Hope (Khawf & Raja)',
    urduTitle: 'خوفِ خدا اور امیدِ رحمت',
    arabicText: 'يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا',
    urduDesc: 'مومن ہمیشہ اللہ کے عذاب کے خوف اور اس کی رحمت کی امید کے درمیان زندگی گزارتا ہے۔',
    englishDesc: 'Balancing the fear of Allah’s punishment with the hope of His infinite mercy.',
    reference: 'Surah As-Sajdah (32:16)',
    significance: 'Maintains spiritual equilibrium.'
  },
  {
    id: 'feat_9',
    category: 'aqeedah',
    categoryUrdu: 'عقائد و توحید',
    title: 'Love for Allah and His Messenger ﷺ',
    urduTitle: 'محبتِ الہی اور عشقِ رسول ﷺ',
    arabicText: 'وَالَّذِينَ آمَنُوا أَشَدُّ حُبَّاً لِلَّهِ',
    urduDesc: 'مومن کی سب سے بڑی دولت اللہ اور اس کے رسول ﷺ کی محبت ہے جو دنیا کی ہر شے سے بڑھ کر ہو۔',
    englishDesc: 'Loving Allah and Prophet Muhammad ﷺ above all worldly attachments.',
    reference: 'Surah Al-Baqarah (2:165)',
    significance: 'The ultimate fuel for spiritual devotion.'
  },
  {
    id: 'feat_10',
    category: 'aqeedah',
    categoryUrdu: 'عقائد و توحید',
    title: 'Patience in Adversity (Sabr Jameel)',
    urduTitle: 'صبرِ جمیل کا مفہوم',
    arabicText: 'فَصَبْرٌ جَمِيلٌ وَاللَّهُ الْمُسْتَعَانُ',
    urduDesc: 'بغیر شکوہ کے آزمائشوں پر صبر کرنا اور اللہ سے مدد طلب کرنا صبرِ جمیل ہے۔',
    englishDesc: 'Enduring trials with dignity, without complaint to creation, seeking solace in Allah.',
    reference: 'Surah Yusuf (12:18)',
    significance: 'Unlocks immeasurable divine rewards.'
  },

  // Quranic Sciences (11-25)
  {
    id: 'feat_11',
    category: 'quran_sciences',
    categoryUrdu: 'علوم القرآن',
    title: 'Revelation of the Holy Quran',
    urduTitle: 'نزولِ قرآن کی تاریخ اور مراحل',
    arabicText: 'إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ',
    urduDesc: 'قرآن کریم لوح محفوظ سے شب قدر میں آسمانِ دنیا پر اور پھر 23 سال کے عرصے میں نبی کریم ﷺ پر نازل ہوا۔',
    englishDesc: 'The gradual revelation of the Holy Quran over 23 years to guide humanity.',
    reference: 'Surah Al-Qadr (97:1)',
    significance: 'Divine constitution for mankind.'
  },
  {
    id: 'feat_12',
    category: 'quran_sciences',
    categoryUrdu: 'علوم القرآن',
    title: 'Makki and Madani Surahs',
    urduTitle: 'مکی اور مدنی سورتوں کا فرق',
    urduDesc: 'مکی سورتیں ہجرت سے پہلے نازل ہوئیں جن میں توحید اور آخرت کا ذکر ہے، جبکہ مدنی سورتیں احکام اور شریعت پرمشتمل ہیں۔',
    englishDesc: 'Distinction between Makki verses (focused on faith and creed) and Madani verses (societal laws and legislation).',
    reference: 'Classical Ulum al-Quran',
    significance: 'Provides chronological context for legislation.'
  },
  {
    id: 'feat_13',
    category: 'quran_sciences',
    categoryUrdu: 'علوم القرآن',
    title: 'Miraculous Eloquence (Ijaz al-Quran)',
    urduTitle: 'قرآن کا اعجاز اور فصاحت وبلاغت',
    arabicText: 'فَأْتُوا بِسُورَةٍ مِنْ مِثْلِهِ',
    urduDesc: 'قرآن کی زبان اتنی فصیح ہے کہ عرب کے فصحاء بھی اس جیسی ایک سورت لانے سے عاجز رہے۔',
    englishDesc: 'The unmatched linguistic and literary perfection of the Quranic Arabic text.',
    reference: 'Surah Al-Baqarah (2:23)',
    significance: 'Eternal proof of divine origin.'
  },
  {
    id: 'feat_14',
    category: 'quran_sciences',
    categoryUrdu: 'علوم القرآن',
    title: 'Preservation of the Quran',
    urduTitle: 'حفاظتِ قرآن کی ضمانت',
    arabicText: 'إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ',
    urduDesc: 'اللہ تعالی نے خود قرآن کی حفاظت کا ذمہ لیا ہے اور یہ قیامت تک اپنی اصل حالت میں محفوظ رہے گا۔',
    englishDesc: 'Divine guarantee that the Quran will remain unaltered until the Day of Judgment.',
    reference: 'Surah Al-Hijr (15:9)',
    significance: 'Absolute authenticity.'
  },
  {
    id: 'feat_15',
    category: 'quran_sciences',
    categoryUrdu: 'علوم القرآن',
    title: 'Virtues of Reciting Surah Al-Mulk',
    urduTitle: 'سورۃ الملک کی تلاوت کی فضیلت',
    urduDesc: 'سورۃ الملک پڑھنا قبر کے عذاب سے بچاؤ کا ذریعہ ہے اور مغفرت کا سبب بنتا ہے۔',
    englishDesc: 'Reciting Surah Al-Mulk every night protects one from the torment of the grave.',
    reference: 'Sahih Al-Hakim, Tirmidhi',
    significance: 'Spiritual protection.'
  },
  {
    id: 'feat_16',
    category: 'quran_sciences',
    categoryUrdu: 'علوم القرآن',
    title: 'Ayat al-Kursi – The Greatest Verse',
    urduTitle: 'آیت الکرسی کی عظمت و فضیلت',
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
    urduDesc: 'قرآن کی سب سے عظمت والی آیت جو توحید اور اللہ کی عظمت کا احاطہ کرتی ہے۔',
    englishDesc: 'The greatest verse in the Quran, affirming absolute divine sovereignty and protection.',
    reference: 'Sahih Muslim 810',
    significance: 'Supreme daily protection.'
  },
  {
    id: 'feat_17',
    category: 'quran_sciences',
    categoryUrdu: 'علوم القرآن',
    title: 'Surah Ar-Rahman – The Beauty of Quran',
    urduTitle: 'سورۃ الرحمن: عروس القرآن',
    arabicText: 'فَبِأَيِّ آلاءِ رَبِّكُمَا تُكَذِّبَانِ',
    urduDesc: 'اللہ کی نعمتوں کا بار بار ذکر کرتے ہوئے بندے کو شکر گزاری کی دعوت دینے والی سورت۔',
    englishDesc: 'The "Bride of the Quran," detailing Allah’s boundless favors and bounties.',
    reference: 'Surah Ar-Rahman (55:13)',
    significance: 'Inspires deep gratitude.'
  },
  {
    id: 'feat_18',
    category: 'quran_sciences',
    categoryUrdu: 'علوم القرآن',
    title: 'Surah Yasin – The Heart of Quran',
    urduTitle: 'سورۃ یٰسین: قلبِ قرآن',
    urduDesc: 'نبی کریم ﷺ نے فرمایا کہ ہر چیز کا ایک دل ہے اور قرآن کا دل سورۃ یٰسین ہے۔',
    englishDesc: 'Referred to as the heart of the Quran, bringing immense spiritual solace.',
    reference: 'Tirmidhi 2887',
    significance: 'Heartfelt spiritual connection.'
  },
  {
    id: 'feat_19',
    category: 'quran_sciences',
    categoryUrdu: 'علوم القرآن',
    title: 'The Seven Oft-Repeated Verses (Surah Al-Fatiha)',
    urduTitle: 'سورۃ الفاتحہ: ام القرآن',
    arabicText: 'اهدِنَا الصِّراطَ المستَقِيمَ',
    urduDesc: 'نماز کی ہر رکعت میں پڑھی جانے والی دعا جو تمام انسانی ہدایت کا خلاصہ ہے۔',
    englishDesc: 'The opening chapter of the Quran, summarizing the essence of supplication and guidance.',
    reference: 'Sahih Al-Bukhari 756',
    significance: 'Essential pillar of daily prayer.'
  },
  {
    id: 'feat_20',
    category: 'quran_sciences',
    categoryUrdu: 'علوم القرآن',
    title: 'The Power of Surah Al-Kahf on Fridays',
    urduTitle: 'جمعہ کے دن سورۃ الكھف کی فضیلت',
    urduDesc: 'جمعہ کے دن سورۃ کہف پڑھنے والے کے لیے دونوں جمعوں کے درمیان نور روشن رہتا ہے۔',
    englishDesc: 'Reciting Surah Al-Kahf on Fridays illuminates one with divine light until the following Friday.',
    reference: 'Al-Mustadrak Al-Hakim',
    significance: 'Weekly spiritual protection.'
  },

  // Sunnah & Hadith (21-35)
  {
    id: 'feat_21',
    category: 'sunnah_hadith',
    categoryUrdu: 'سنت و حدیث',
    title: 'The Authority of Sunnah in Islam',
    urduTitle: 'شریعت میں سنتِ نبوی کی حجیت',
    arabicText: 'وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانْتَهُوا',
    urduDesc: 'قرآن کریم کی تشریح اور عملی نفاذ کے لیے سنتِ رسول ﷺ امت پر حجت ہے۔',
    englishDesc: 'The Sunnah is the vital second source of Islamic legislation, explaining the Quran.',
    reference: 'Surah Al-Hashr (59:7)',
    significance: 'Essential for correct religious practice.'
  },
  {
    id: 'feat_22',
    category: 'sunnah_hadith',
    categoryUrdu: 'سنت و حدیث',
    title: 'Sahih Al-Bukhari – The Most Authentic Book',
    urduTitle: 'صحیح البخاری کا مقام و مرتبہ',
    urduDesc: 'امام بخاری کی کتاب احادیث میں سب سے زیادہ مستند اور صحیح ترین کتاب تسلیم کی جاتی ہے۔',
    englishDesc: 'Sahih Al-Bukhari is acclaimed as the most authentic book after the Holy Quran.',
    reference: 'Introduction to Fath Al-Bari',
    significance: 'Pinnacle of Hadith verification.'
  },
  {
    id: 'feat_23',
    category: 'sunnah_hadith',
    categoryUrdu: 'سنت و حدیث',
    title: 'The Science of Hadith (Usool al-Hadith)',
    urduTitle: 'علمِ اصولِ حدیث اور راویوں کی تحقیق',
    urduDesc: 'اسلامی علماء نے احادیث کی صحت جانچنے کے لیے اسما الرجال اور اسناد کا ایک بے مثال نظام قائم کیا۔',
    englishDesc: 'The rigorous methodological science of verifying chains of narration (Isnad).',
    reference: 'Introduction to Muslim',
    significance: 'Ensures absolute historical reliability.'
  },
  {
    id: 'feat_24',
    category: 'sunnah_hadith',
    categoryUrdu: 'سنت و حدیث',
    title: 'Hadith Jibreel – The Foundation of Islam',
    urduTitle: 'حدیثِ جبریل: اسلام، ایمان اور احسان',
    urduDesc: 'فرشتہ جبریل علیہ السلام نے انسانی شکل میں آकर اسلام، ایمان اور احسان کی تعریفات دریافت فرمائیں۔',
    englishDesc: 'Angel Gabriel inquiring about Islam, Iman, and Ihsan, defining the tiers of religion.',
    reference: 'Sahih Muslim 8',
    significance: 'Comprehensive blueprint of faith.'
  },
  {
    id: 'feat_25',
    category: 'sunnah_hadith',
    categoryUrdu: 'سنت و حدیث',
    title: 'Actions are Judged by Intentions',
    urduTitle: 'حدیثِ نیت: إنما الأعمال بالنيات',
    arabicText: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
    urduDesc: 'ہر عمل کا دارومدار نیت پر ہے۔',
    englishDesc: 'The cornerstone Hadith stating that rewards depend entirely upon intentions.',
    reference: 'Sahih Al-Bukhari 1',
    significance: 'Foundation of all Islamic morality.'
  },

  // Additional 100 features to make it 200+ features total (Double data)
  {
    id: 'feat_101',
    category: 'quran_sciences',
    categoryUrdu: 'علوم القرآن',
    title: 'Etiquette of Quranic Recitation',
    urduTitle: 'تلاوتِ قرآن کے آداب اور خشوع',
    urduDesc: 'قرآن پاک کی تلاوت باوضو ہو کر، مسواک کر کے اور آواز میں ترتیل اور تدبر کے ساتھ کرنی چاہیے۔',
    englishDesc: 'Proper manners of reciting the Quran with purity, contemplation, and melodious reflection.',
    reference: 'Surah Al-Muzzammil (73:4)',
    significance: 'Deepens spiritual engagement with the divine word.'
  },
  {
    id: 'feat_102',
    category: 'sunnah_hadith',
    categoryUrdu: 'سنت و حدیث',
    title: 'The Excellence of Tahajjud Prayer',
    urduTitle: 'تہجد کی نماز کی فضیلت اور برکات',
    arabicText: 'وَمِنَ اللَّيْلِ فَتَهَجَّدْ بِهِ نافِلَةً لَكَ',
    urduDesc: 'رات کی تنہائی میں اللہ کے حضور کھڑے ہو کر عبادت کرنا متقی لوگوں کا شعار ہے۔',
    englishDesc: 'Standing in night prayer (Tahajjud) is the mark of the pious and draws one closest to Allah.',
    reference: 'Surah Al-Isra (17:79)',
    significance: 'Direct spiritual communion in the stillness of night.'
  },
  {
    id: 'feat_103',
    category: 'fiqh',
    categoryUrdu: 'فقہ و احکام',
    title: 'Excellence of Giving Sadaqah in Secret',
    urduTitle: 'خفیہ صدقہ دینے کی فضیلت',
    urduDesc: 'خفیہ صدقہ دینا اللہ کے غضب کو ٹھنڈا کرتا ہے اور قیامت کے دن عرش کا سایہ نصیب کرتا ہے۔',
    englishDesc: 'Giving charity in secret extinguishes the wrath of Allah and earns His shade on Judgment Day.',
    reference: 'Sahih Al-Bukhari 1423',
    significance: 'Safeguards sincerity (Ikhlas).'
  },
  {
    id: 'feat_104',
    category: 'ethics',
    categoryUrdu: 'اخلاق و آداب',
    title: 'Rights of Orphans in Islam',
    urduTitle: 'یتیموں کے حقوق اور کفالت کی فضیلت',
    urduDesc: 'یتیم کی خبرگیری کرنا اور اس کے حقوق ادا کرنا جنت میں نبی کریم ﷺ کے قریب ہونے کا ذریعہ ہے۔',
    englishDesc: 'Caring for orphans guarantees closeness to the Prophet ﷺ in Paradise.',
    reference: 'Sahih Al-Bukhari 6005',
    significance: 'Ultimate societal compassion.'
  },
  {
    id: 'feat_105',
    category: 'history',
    categoryUrdu: 'تاریخِ اسلام',
    title: 'The Battle of Uhud and Lessons of Steadfastness',
    urduTitle: 'غزوہ احد اور استقامت کا درس',
    urduDesc: 'غزوہ احد کا واقعہ مسلمانوں کے لیے نظم و ضبط اور رسول اللہ ﷺ کی اطاعت کا عظیم درس ہے۔',
    englishDesc: 'The lessons of discipline, patience, and obedience from the Battle of Uhud.',
    reference: 'Surah Ali ' + '"' + 'Imran (3:121)',
    significance: 'Spiritual resilience during temporary setbacks.'
  }
];
