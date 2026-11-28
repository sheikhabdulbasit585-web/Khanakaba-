import { Language, PortalId } from '../types';

export interface TranslationStrings {
  brandTitle: string;
  brandSubtitle: string;
  bismillah: string;
  enterPortal: string;
  introGateTitle: string;
  introGateSubtitle: string;
  introGateDescription: string;
  introGateEnterBtn: string;
  introGateQuickLive: string;
  introGateQuickQuran: string;
  introGateQuickHisnul: string;
  introGateFeaturesBadge: string;
  navHome: string;
  navIntroGate: string;
  navLiveKaaba: string;
  navLiveMadinah: string;
  navQuran: string;
  navDownloads: string;
  navPrayers: string;
  navTasbeeh: string;
  navMorePortals: string;
  navHisnulMuslim: string;
  navMadinahHub: string;
  navMakkahMadinah: string;
  navAiChat: string;
  nav100Features: string;
  searchPlaceholder: string;
  accessPortal: string;
  downloadBtn: string;
  explorePortalsHeading: string;
  explorePortalsSubheading: string;
  allPortalsCategoryBadge: string;
  matchingPortals: string;
  clearBtn: string;
  statLiveHd: string;
  statFeatures: string;
  statDownloads: string;
  statHadiths: string;
  watchKaabaLiveBtn: string;
  explore100FeaturesBtn: string;
  languageSelectLabel: string;
  navAllPortalsLive: string;
  navIslamicMcqs: string;
}

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  en: {
    brandTitle: 'ISLAMIC CONTENT FEATURES',
    brandSubtitle: 'The Official Islamic Platform',
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    enterPortal: 'Enter Sanctuary',
    introGateTitle: 'ISLAMIC CONTENT FEATURES PLATFORM',
    introGateSubtitle: 'ميزات المحتوى الإسلامي — The Holy Sanctuaries & Content Portal',
    introGateDescription: 'Welcome to the world’s premier authentic Islamic platform. Connect directly with 24/7 Live Kaaba & Madinah HD broadcasts, read and listen to the Holy Quran recited by legendary Imams, access Hisnul Muslim supplications, explore 200+ authenticated Islamic encyclopedia features, calculate Zakat, and download verified resources across 19 categories.',
    introGateEnterBtn: 'ENTER SANCTUARY & HOME PAGE →',
    introGateQuickLive: 'Watch Kaaba Live',
    introGateQuickQuran: 'Read Holy Quran',
    introGateQuickHisnul: 'Hisnul Muslim Duas',
    introGateFeaturesBadge: 'Authentic • Live 24/7 • 200+ Features',
    navHome: 'Home',
    navIntroGate: 'Intro Gate',
    navLiveKaaba: 'Live Kaaba',
    navLiveMadinah: 'Live Madinah',
    navQuran: 'Holy Quran',
    navDownloads: 'Downloads',
    navPrayers: 'Prayers',
    navTasbeeh: 'Tasbeeh',
    navMorePortals: 'More Portals ▼',
    navHisnulMuslim: 'Hisnul Muslim',
    navMadinahHub: 'Madinah Munawwarah',
    navMakkahMadinah: 'Makkah & Madinah',
    navAiChat: 'Gemini AI Scholar',
    nav100Features: '100+ Features',
    searchPlaceholder: 'Search across 100+ Islamic features, Quran, Duas, Hadith, Downloads...',
    accessPortal: 'Access Portal',
    downloadBtn: 'Download',
    explorePortalsHeading: 'Islamic Portals & Services Directory',
    explorePortalsSubheading: 'Select any portal below to access authentic spiritual tools, live broadcasts, and authorized downloads',
    allPortalsCategoryBadge: 'Grand Portal Directory',
    matchingPortals: 'Matching Portals',
    clearBtn: 'Clear',
    statLiveHd: 'Live HD Broadcast',
    statFeatures: 'Islamic Encyclopedia',
    statDownloads: 'Download Center',
    statHadiths: 'Sahih Hadiths',
    watchKaabaLiveBtn: 'WATCH KAABA LIVE 24/7',
    explore100FeaturesBtn: '100+ Islamic Features',
    languageSelectLabel: 'Language',
    navAllPortalsLive: 'All Portals Live',
    navIslamicMcqs: '10,000+ Islamic MCQs'
  },
  ur: {
    brandTitle: 'اسلامک کنٹینٹ فیچرز',
    brandSubtitle: 'مستند اسلامی پلیٹ فارم اور انسائیکلوپیڈیا',
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    enterPortal: 'داخل ہوں',
    introGateTitle: 'اسلامک کنٹینٹ فیچرز پورٹل',
    introGateSubtitle: 'ميزات المحتوى الإسلامي — حرمین شریفین اور اسلامی مضامین کا مرکز',
    introGateDescription: 'دنیا کے مستند ترین اسلامی پلیٹ فارم میں خوش آمدید۔ 24/7 لائیو خانہ کعبہ اور مسجد نبوی شریف کی نشریات دیکھیں، ائمہ حرمین کی آواز میں قرآن پاک کی تلاوت سنیں، حصن المسلم کی مسنون دعائیں پڑھیں، 200 سے زائد اسلامی مضامین و انسائیکلوپیڈیا کا مطالعہ کریں اور 19 مختلف کیٹیگریز میں مستند پی ڈی ایف اور آڈیو ڈاؤن لوڈ کریں۔',
    introGateEnterBtn: 'ہوم پیج اور پورٹلز میں داخل ہوں ←',
    introGateQuickLive: 'لائیو خانہ کعبہ دیکھیں',
    introGateQuickQuran: 'قرآن مجید پڑھیں',
    introGateQuickHisnul: 'حصن المسلم دعائیں',
    introGateFeaturesBadge: 'مستند • 24 گھنٹے لائیو • 200+ فیچرز',
    navHome: 'ہوم پیج',
    navIntroGate: 'تعارفی گیٹ',
    navLiveKaaba: 'لائیو کعبہ',
    navLiveMadinah: 'لائیو مدینہ',
    navQuran: 'قرآن مجید',
    navDownloads: 'ڈاؤن لوڈز',
    navPrayers: 'اوقاتِ نماز',
    navTasbeeh: 'ڈیجیٹل تسبیح',
    navMorePortals: 'مزید پورٹلز ▼',
    navHisnulMuslim: 'حصن المسلم',
    navMadinahHub: 'مدینہ منورہ ہب',
    navMakkahMadinah: 'مکہ و مدینہ',
    navAiChat: 'جیمنی اے آئی عالم',
    nav100Features: '100+ اسلامی فیچرز',
    searchPlaceholder: 'قرآن مجید، احادیث، مسنون دعائیں اور ڈاؤن لوڈز تلاش کریں...',
    accessPortal: 'پورٹل کھولیں',
    downloadBtn: 'ڈاؤن لوڈ',
    explorePortalsHeading: 'اسلامی پورٹلز اور خدمات کی ڈائریکٹری',
    explorePortalsSubheading: 'روحانی ٹولز، براہ راست نشریات اور تصدیق شدہ ڈاؤن لوڈز تک رسائی کے لیے پورٹل منتخب کریں',
    allPortalsCategoryBadge: 'مکمل پورٹل ڈائریکٹری',
    matchingPortals: 'ملتے جلتے پورٹلز',
    clearBtn: 'صاف کریں',
    statLiveHd: 'براہ راست ایچ ڈی نشریات',
    statFeatures: 'اسلامی انسائیکلوپیڈیا',
    statDownloads: 'ڈاؤن لوڈ سینٹر',
    statHadiths: 'مستند صحیح احادیث',
    watchKaabaLiveBtn: 'کعبہ شریف لائیو دیکھیں 24/7',
    explore100FeaturesBtn: '100+ اسلامی فیچرز',
    languageSelectLabel: 'زبان منتخب کریں',
    navAllPortalsLive: 'تمام پورٹلز لائیو',
    navIslamicMcqs: '10,000+ اسلامی ایم سی کیوز'
  },
  ar: {
    brandTitle: 'ميزات المحتوى الإسلامي',
    brandSubtitle: 'المنصة الإسلامية الرسمية وموسوعة الفوائد',
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    enterPortal: 'ادخل إلى المنصة',
    introGateTitle: 'منصة ميزات المحتوى الإسلامي',
    introGateSubtitle: 'ميزات المحتوى الإسلامي — البوابة الشاملة للحرمين والموسوعة',
    introGateDescription: 'أهلاً بكم في المنصة الإسلامية الكبرى. شاهدوا البث المباشر على مدار الساعة للكعبة المشرفة والمسجد النبوي بجودة فائقة، واستمعوا إلى تلاوات القرآن الكريم بأصوات أئمة الحرمين، واقرؤوا أذكار حصن المسلم المعتمدة، وتصفحوا أكثر من 200 موضوع إسلامي موثق، مع إمكانية تحميل الكتب والملفات الصوتية عبر 19 قسماً.',
    introGateEnterBtn: 'الدخول إلى الصفحة الرئيسية واستكشاف البوابات ←',
    introGateQuickLive: 'البث المباشر للكعبة',
    introGateQuickQuran: 'القرآن الكريم',
    introGateQuickHisnul: 'أذكار حصن المسلم',
    introGateFeaturesBadge: 'موثق • بث مباشر 24/7 • أكثر من 200 ميزة',
    navHome: 'الرئيسية',
    navIntroGate: 'بوابة الدخول',
    navLiveKaaba: 'مباشر الكعبة',
    navLiveMadinah: 'مباشر المدينة',
    navQuran: 'القرآن الكريم',
    navDownloads: 'مركز التحميل',
    navPrayers: 'مواقيت الصلاة',
    navTasbeeh: 'المسبحة الإلكترونية',
    navMorePortals: 'المزيد من البوابات ▼',
    navHisnulMuslim: 'حصن المسلم',
    navMadinahHub: 'المدينة المنورة',
    navMakkahMadinah: 'مكة والمدينة',
    navAiChat: 'المفتي الذكي (جيميني)',
    nav100Features: '100+ ميزة إسلامية',
    searchPlaceholder: 'ابحث في القرآن الكريم، الأحاديث، الأذكار، والتنزيلات...',
    accessPortal: 'دخول البوابة',
    downloadBtn: 'تحميل',
    explorePortalsHeading: 'دليل البوابات والخدمات الإسلامية الشاملة',
    explorePortalsSubheading: 'اختر أي بوابة أدناه للوصول إلى الأدوات الروحية، البث المباشر، والتحميلات المعتمدة',
    allPortalsCategoryBadge: 'الدليل العام للبوابات',
    matchingPortals: 'البوابات المطابقة',
    clearBtn: 'مسح',
    statLiveHd: 'بث مباشر عالي الدقة 24/7',
    statFeatures: 'الموسوعة الإسلامية',
    statDownloads: 'مركز التحميلات المعتمد',
    statHadiths: 'أحاديث نبوية صحيحة',
    watchKaabaLiveBtn: 'شاهد بث الكعبة المشرفة 24/7',
    explore100FeaturesBtn: '100+ ميزة إسلامية',
    languageSelectLabel: 'اختر اللغة',
    navAllPortalsLive: 'جميع البوابات مباشرة',
    navIslamicMcqs: '10,000+ أسئلة واختبارات'
  }
};

export const PORTAL_TRANSLATIONS: Record<string, Record<Language, { title: string; desc: string }>> = {
  'islamic-mcq-portal': {
    en: { title: '10,000+ Islamic MCQs Portal', desc: 'Comprehensive testing hub with 10,000+ verified Islamic multiple choice questions powered by Gemini AI' },
    ur: { title: '10,000+ اسلامی ایم سی کیوز پورٹل', desc: 'قرآن، حدیث اور اسلامی تاریخ پر مبنی 10,000+ تصدیق شدہ ایم سی کیوز اور جیمنی اے آئی جنریٹر' },
    ar: { title: 'بوابة 10,000+ سؤال واختبار إسلامي', desc: 'مركز اختبارات شامل يضم آلاف الأسئلة الاختيارية الموثقة مع مولد ذكي بالذكاء الاصطناعي' }
  },
  'all-portals-live': {
    en: { title: 'All Portals Live on Domain', desc: 'Complete directory of all 40+ Islamic portals active and accessible with live domain links' },
    ur: { title: 'ڈومین پر تمام پورٹلز لائیو', desc: 'ویب سائٹ کے تمام 40+ اسلامی پورٹلز کی لائیو ڈائریکٹری اور ڈائریکٹ لنکس' },
    ar: { title: 'جميع البوابات مباشرة على النطاق', desc: 'الدليل الكامل والشامل لجميع بوابات الموقع المباشرة مع روابط النطاق المباشرة' }
  },
  'makkah-madinah-hub': {
    en: { title: 'Makkah & Madinah Sanctuaries', desc: 'Unified dual-sanctuary portal for Masjid al-Haram, Masjid Nabawi, and all holy Ziyarat sites' },
    ur: { title: 'مکہ مکرمہ اور مدینہ منورہ زیارات', desc: 'مسجد الحرام، مسجد نبوی اور تمام مقدس تاریخی زیارات کا مشترکہ جامع پورٹل' },
    ar: { title: 'بوابة الحرمين الشريفين', desc: 'بوابة موحدة للمسجد الحرام والمسجد النبوي الشريف وجميع المعالم التاريخية' }
  },
  'madinah-munawwarah-hub': {
    en: { title: 'Madinah Munawwarah Hub (25 Portals)', desc: 'Complete Madinah Munawwarah portal featuring 25 specialized Ziyarat, Masjid Nabawi, and historical portals' },
    ur: { title: 'مدینہ منورہ ہب (25 پورٹلز)', desc: 'مدینہ منورہ، مسجد نبوی، روضہ رسول اور تمام 25 تاریخی زیارات کا مکمل پورٹل' },
    ar: { title: 'مركز المدينة المنورة (25 بوابة)', desc: 'بوابة شاملة لمعالم المدينة المنورة، المسجد النبوي، والروضة الشريفة و25 قسماً تاريخياً' }
  },
  'ai-chat': {
    en: { title: 'Gemini AI Islamic Scholar Chat', desc: 'Multi-turn intelligent chatbot assistant powered by Gemini 4 Hydrogen, Carbon & Flash Lite' },
    ur: { title: 'جیمنی اے آئی اسلامی اسکالر چیٹ', desc: 'قرآن و سنت کی روشنی میں رہنمائی فراہم کرنے والا ذہین ترین اے آئی اسسٹنٹ' },
    ar: { title: 'المساعد الإسلامي الذكي (جيميني)', desc: 'شات بوت ذكي للإجابة عن الاستفسارات الدينية مستنداً للقرآن والسنة المطهرة' }
  },
  'islamic-100-features': {
    en: { title: '100+ Islamic Content Features', desc: 'Explore 100+ authenticated Islamic topics, Aqeedah, Quranic sciences, Fiqh, and Duas with PDF export' },
    ur: { title: '100+ اسلامی مضامین و انسائیکلوپیڈیا', desc: 'عقائد، علوم القرآن، سیرت، فقہ اور مسنون دعاؤں پر مشتمل 100+ موضوعات پی ڈی ایف ڈاؤن لوڈ کے ساتھ' },
    ar: { title: '100+ ميزة وموسوعة إسلامية', desc: 'أكثر من 100 موضوع موثق في العقيدة، علوم القرآن، الفقه، والأذكار مع تنزيل PDF' }
  },
  'hisnul-muslim': {
    en: { title: 'Hisnul Muslim (حصن المسلم)', desc: 'Complete authentic daily supplications, morning & evening azkar by Sheikh Saeed bin Ali Al-Qahtani' },
    ur: { title: 'حصن المسلم (مسنون دعائیں)', desc: 'شیخ سعید بن علی القحطانی رحمہ اللہ کی مستند دعائیں، صبح و شام کے اذکار اور تسبیح کاؤنٹر' },
    ar: { title: 'حصن المسلم من أذكار الكتاب والسنة', desc: 'الأذكار اليومية الصحيحة وأذكار الصباح والمساء للشيخ سعيد بن علي بن وهف القحطاني' }
  },
  'downloads': {
    en: { title: 'Portal Downloads (19 Categories)', desc: 'Official download center for verified PDFs, MP3s, 4K wallpapers across all 19 Islamic categories' },
    ur: { title: 'پورٹل ڈاؤن لوڈز (19 کیٹیگریز)', desc: 'تمام 19 شعبوں کے تصدیق شدہ پی ڈی ایف، آڈیو تلاوتیں، ویڈیوز اور 4K وال پیپرز' },
    ar: { title: 'مركز التحميل الشامل (19 فئة)', desc: 'تحميل مباشر للكتب والقرآن بصوت أئمة الحرمين وخلفيات بدقة 4K موثقة' }
  },
  'live-kaaba': {
    en: { title: 'Live Kaaba 24/7', desc: 'Watch live broadcast from Masjid al-Haram in Makkah' },
    ur: { title: 'لائیو خانہ کعبہ 24/7', desc: 'مسجد الحرام مکہ مکرمہ سے براہ راست چوبیس گھنٹے ایچ ڈی نشریات' },
    ar: { title: 'بث مباشر الكعبة المشرفة 24/7', desc: 'مشاهدة البث الحي المباشر من المسجد الحرام بمكة المكرمة' }
  },
  'live-madinah': {
    en: { title: 'Live Madinah 24/7', desc: 'Experience the serene live streams of Masjid an-Nabawi' },
    ur: { title: 'لائیو مسجد نبوی 24/7', desc: 'مسجد نبوی شریف مدینہ منورہ سے براہ راست پرنور نشریات' },
    ar: { title: 'بث مباشر المسجد النبوي 24/7', desc: 'مشاهدة البث الحي المباشر من رحاب المسجد النبوي الشريف بالمدينة المنورة' }
  },
  'quran': {
    en: { title: 'Holy Quran & Imams', desc: 'Read Quran text with audio recitations by world renowned Imams' },
    ur: { title: 'قرآن مجید اور ائمہ حرمین', desc: 'مصحف عثمانی، اردو و انگریزی ترجمہ اور عالمی شہرت یافتہ ائمہ کی تلاوت' },
    ar: { title: 'القرآن الكريم وتلاوات الأئمة', desc: 'قراءة المصحف الشريف بالرسم العثماني مع التلاوات العطرة لأئمة الحرمين' }
  },
  'prayer-times': {
    en: { title: 'Prayer Times & Qibla', desc: 'Accurate prayer schedules and GPS Qibla compass direction' },
    ur: { title: 'اوقاتِ نماز اور قبلہ نما', desc: 'درست ترین اوقاتِ نماز، گلوبل پریئر میپ اور قبلہ کی سمت کا قطب نما' },
    ar: { title: 'مواقيت الصلاة واتجاه القبلة', desc: 'مواقيت الصلاة الدقيقة وخريطة الصلاة العالمية وبوصلة القبلة الذكية' }
  },
  'islamic-content-studio': {
    en: { title: 'Islamic Content Studio', desc: 'Create beautiful Islamic posts, Quranic verse designs, Hadiths, and YouTube scripts' },
    ur: { title: 'اسلامک کنٹینٹ سٹوڈیو', desc: 'قرآنی آیات کے خوبصورت کارڈز، احادیث اور سوشل میڈیا پوسٹس ڈیزائن کریں' },
    ar: { title: 'استوديو المحتوى الإسلامي', desc: 'تصميم بطاقات الآيات القرآنية، الأحاديث النبوية، والمنشورات الدعوية' }
  },
  'eid': {
    en: { title: 'Eid & Al-Sudais Portal', desc: 'Choti & Badi Eid celebrations and Al-Sudais audio downloads' },
    ur: { title: 'عید پورٹل اور شیخ السدیس تلاوت', desc: 'عید الفطر و عید الاضحی کے احکام اور شیخ عبد الرحمن السدیس کی آڈیو تلاوتیں' },
    ar: { title: 'بوابة العيد وتلاوات الشيخ السديس', desc: 'أحكام العيدين السعيدين ومكتبة تلاوات الشيخ عبد الرحمن السديس' }
  },
  'zakat': {
    en: { title: 'Zakat Calculator', desc: 'Calculate accurate Zakat on gold, silver, cash, and business assets' },
    ur: { title: 'زکوٰۃ کیلکولیٹر', desc: 'سونے، چاندی، نقدی اور تجارتی سامان پر شرعی اصولوں کے مطابق درست زکوٰۃ کا حساب' },
    ar: { title: 'حاسبة الزكاة الشرعية', desc: 'حساب زكاة المال، الذهب، الفضة، وعروض التجارة وفق الأحكام الفقهية' }
  },
  'hadith': {
    en: { title: 'Hadith Collection (10k)', desc: 'Search through 10,000 verified Hadiths across major Sahih books' },
    ur: { title: 'مجموعہ کتبِ احادیث (10,000+)', desc: 'صحیح بخاری، صحیح مسلم اور سنن کی 10 ہزار سے زائد تصدیق شدہ احادیث' },
    ar: { title: 'موسوعة الأحاديث النبوية (10,000+)', desc: 'بحث وتصفح في أكثر من 10 آلاف حديث نبوي صحيح من كتب الصحاح والسنن' }
  },
  'quiz': {
    en: { title: 'Islamic Quiz Portal', desc: 'Test your Islamic knowledge with 100-question interactive quizzes' },
    ur: { title: 'اسلامک کوئز پورٹل', desc: 'اسلامی تاریخ، عقائد اور ارکانِ دین پر مبنی 100 سوالات پر مشتمل کوئز' },
    ar: { title: 'مسابقات المعرفة الإسلامية', desc: 'اختبر معلوماتك الدينية عبر مسابقات تفاعلية تضم مئات الأسئلة المتنوعة' }
  },
  'qa-mcq-hub': {
    en: { title: '100+ Q&A & MCQ Hub', desc: 'Explore 100+ Q&A encyclopedia and 100+ MCQs with custom question creator' },
    ur: { title: '100+ سوال و جواب اور ایم سی کیوز', desc: 'اسلامی سوال و جواب کا مستند انسائیکلوپیڈیا اور آن لائن ٹیسٹ سسٹم' },
    ar: { title: 'مركز الأسئلة والأجوبة الإسلامية', desc: 'موسوعة شاملة للأسئلة الشائعة والمسابقات مع إمكانية إضافة أسئلة' }
  },
  'three-kaaba': {
    en: { title: '3D Interactive Kaaba', desc: 'Explore a procedural 3D studio lighting Kaaba model built with Three.js' },
    ur: { title: 'تھری ڈی انٹرایکٹو خانہ کعبہ', desc: 'تھری جے ایس ٹیکنالوجی پر مبنی کعبۃ اللہ شریف کا 3D انٹرایکٹو ماڈل' },
    ar: { title: 'الكعبة المشرفة بتقنية 3D', desc: 'استكشاف مجسم الكعبة المشرفة التفاعلي ثلاثي الأبعاد بإضاءة واقعية' }
  },
  'tasbeeh': {
    en: { title: 'Digital Tasbeeh Counter', desc: 'Count your daily Dhikr, Astaghfar, and Durood with haptics' },
    ur: { title: 'ڈیجیٹل تسبیح کاؤنٹر', desc: 'روزمرہ اذکار، استغفار اور درود پاک پڑھنے کے لیے جدید تسبیح کاؤنٹر' },
    ar: { title: 'المسبحة الإلكترونية الذكية', desc: 'عد الأذكار اليومية والاستغفار والصلاة على النبي ﷺ مع حفظ السجلات' }
  },
  'daily-hadith': {
    en: { title: 'Daily Hadith (Gemini AI)', desc: 'Explore authentic daily prophetic Hadiths generated with Gemini AI and Sahih books' },
    ur: { title: 'روزانہ کی حدیث مبارکہ', desc: 'روزانہ کی مستند نبوی احادیث اور ان کی روحانی تشریح و نکات' },
    ar: { title: 'حديث اليوم المبارك', desc: 'حديث نبوي شريف متجدد يومياً مع الشرح والتخريج من كتب السنة' }
  },
  'ai-dream': {
    en: { title: 'AI Dream Interpreter', desc: 'Interpret Islamic dreams based on classical scholarly interpretations' },
    ur: { title: 'اسلامی تعبیرِ خواب (اے آئی)', desc: 'ابن سیرین اور کلاسیکی علماء کے اصولوں پر مبنی خوابوں کی تعبیر' },
    ar: { title: 'تفسير الرؤى والأحلام الشرعي', desc: 'تفسير الأحلام استناداً إلى مصادر التراث الإسلامي المعتمدة لابن سيرين' }
  }
};
