export type PortalId = 
  | 'intro-gate'
  | 'home'
  | 'all-portals-live'
  | 'live-kaaba'
  | 'live-madinah'
  | 'ziyarat'
  | 'tilawat'
  | 'makkah'
  | 'madinah'
  | 'prayer-times'
  | 'quran'
  | 'duas'
  | 'tasbeeh'
  | 'gallery'
  | 'news'
  | 'history'
  | 'support'
  | 'contact'
  | 'about'
  | 'privacy'
  | 'terms'
  | 'admin'
  | 'profile'
  | 'quiz'
  | 'qa-mcq-hub'
  | 'hadith'
  | 'ai-content'
  | 'ai-dream'
  | 'zakat'
  | 'eid'
  | 'three-kaaba'
  | 'hajj-umrah-guide'
  | 'islamic-content-studio'
  | 'daily-hadith'
  | 'downloads'
  | 'hisnul-muslim'
  | 'islamic-100-features'
  | 'ai-chat'
  | 'madinah-munawwarah-hub'
  | 'makkah-madinah-hub'
  | 'islamic-mcq-portal'
  | 'islamic-apps-content'
  | 'daily-islamic-quote'
  | 'quran-video-portal'
  | 'islamic-knowledge-hub'
  | 'islamic-media-collection'
  | 'islamic-digital-world'
  | 'tajdeed-ai';

export const ALL_PORTAL_IDS: PortalId[] = [
  'intro-gate',
  'home',
  'all-portals-live',
  'live-kaaba',
  'live-madinah',
  'ziyarat',
  'tilawat',
  'makkah',
  'madinah',
  'prayer-times',
  'quran',
  'duas',
  'tasbeeh',
  'gallery',
  'news',
  'history',
  'support',
  'contact',
  'about',
  'privacy',
  'terms',
  'admin',
  'profile',
  'quiz',
  'qa-mcq-hub',
  'hadith',
  'ai-content',
  'ai-dream',
  'zakat',
  'eid',
  'three-kaaba',
  'hajj-umrah-guide',
  'islamic-content-studio',
  'daily-hadith',
  'downloads',
  'hisnul-muslim',
  'islamic-100-features',
  'ai-chat',
  'madinah-munawwarah-hub',
  'makkah-madinah-hub',
  'islamic-mcq-portal',
  'islamic-apps-content',
  'daily-islamic-quote',
  'quran-video-portal',
  'islamic-knowledge-hub',
  'islamic-media-collection',
  'islamic-digital-world',
  'tajdeed-ai'
];

export interface IslamicDailyQuote {
  id: string;
  type: 'ayah' | 'hadith';
  arabic: string;
  english: string;
  reference: string;
  source: string;
  theme: string;
  reflection: string;
  dateGenerated?: string;
}

export const isValidPortalId = (id: string): id is PortalId => {
  return ALL_PORTAL_IDS.includes(id as PortalId);
};

export type FileFormat = 'PDF' | 'MP3' | 'MP4' | 'JPG' | 'PNG';

export type DownloadCategory = 
  | 'Holy Quran'
  | 'Hadith'
  | 'Islamic Duas'
  | 'Daily Azkar'
  | '99 Names of Allah'
  | 'Durood Shareef'
  | 'Seerat-un-Nabi ﷺ'
  | 'Islamic History'
  | 'Islamic Knowledge'
  | 'Islamic Books'
  | 'Islamic Articles'
  | 'Islamic MCQs'
  | 'Makkah & Madinah'
  | 'Islamic Calendar'
  | 'Prayer Times'
  | 'Islamic Audio'
  | 'Islamic Videos'
  | 'Islamic Wallpapers'
  | 'Islamic Education';

export interface DownloadItem {
  id: string;
  category: DownloadCategory;
  title: string;
  urduTitle: string;
  description: string;
  fileName: string;
  format: FileFormat;
  fileSize: string;
  downloadsCount: number;
  authorizedSource: string;
  previewUrl?: string;
  thumbnailUrl?: string;
  fileType: 'pdf-document' | 'audio-mp3' | 'video-mp4' | 'image-hd' | 'guide-notes';
  tags: string[];
}

export type Language = 'en' | 'ur' | 'ar';

export interface HadithItem {
  id: string;
  book: 'Sahih Al-Bukhari' | 'Sahih Muslim' | 'Jami At-Tirmidhi' | 'Sunan An-Nasa\'i' | 'Sunan Abu Dawud' | 'Sunan Ibn Majah';
  hadithNumber: number;
  narrator: string;
  arabic: string;
  urdu: string;
  english: string;
  topic: 'Faith (Iman)' | 'Worship (Salah)' | 'Manners (Akhlaq)' | 'Knowledge' | 'Patience (Sabr)' | 'Forgiveness' | 'Rizq';
}

export interface HistoryArticle {
  id: string;
  title: string;
  category: 'Prophet Muhammad ﷺ' | 'History of Makkah' | 'History of Madinah' | 'Islamic Civilization' | 'Historical Sites';
  introduction: string;
  content: string;
  imageUrl: string;
  references: string;
  readTime: string;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  urduName?: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan';
  arabicText?: string[];
  translationText?: string[];
  urduTranslation?: string[];
}

export interface Reciter {
  id: string;
  name: string;
  arabicName: string;
  title: string;
  style: string;
  country: string;
  audioSampleUrl?: string;
}

export interface ZiyaratVideo {
  id: string;
  title: string;
  channelName: string;
  category: 'Kaaba Live' | 'Masjid al-Haram' | 'Masjid an-Nabawi' | 'Makkah Ziyarat' | 'Madinah Ziyarat' | 'Hajj & Umrah' | 'Quran Recitation' | 'Documentary';
  youtubeId: string;
  description: string;
  isLive?: boolean;
  duration?: string;
  views: number;
}

export interface DuaAzkarItem {
  id: string;
  categoryId: string;
  title: string;
  arabic: string;
  urdu: string;
  transliteration: string;
  translation: string;
  reference: string;
  count: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Kaaba' | 'Masjid al-Haram' | 'Masjid an-Nabawi' | 'Makkah' | 'Madinah' | 'Architecture' | 'Calligraphy' | 'History';
  imageUrl: string;
  description: string;
}

export interface IslamicNews {
  id: string;
  title: string;
  category: 'Makkah Updates' | 'Madinah Updates' | 'Hajj & Umrah' | 'Islamic Events';
  date: string;
  summary: string;
  content: string;
  imageUrl: string;
  source: string;
}

export interface SupportMessage {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  status: 'Unread' | 'In Progress' | 'Resolved';
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  date: string;
  status: 'Active' | 'Unsubscribed';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  bookmarks: number[];
  favoriteDuas: string[];
  tasbeehHistory: { date: string; count: number; tasbeehName: string }[];
  recentQuizScores?: { id: string; quizTitle: string; score: number; total: number; date: string }[];
  bookmarkedSurahs?: { number: number; name: string; englishName: string }[];
  lastVisitedContent?: { portalId: PortalId; title: string; timestamp: string }[];
}
