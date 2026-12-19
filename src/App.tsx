import React, { useState, useEffect } from 'react';
import { PortalId, UserProfile, Surah, Reciter, SupportMessage, NewsletterSubscriber, Language, isValidPortalId } from './types';
import { INITIAL_SUPPORT_MESSAGES, INITIAL_SUBSCRIBERS } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { AudioPlayerModal } from './components/AudioPlayerModal';
import { SeasonalModeBanner, SeasonType } from './components/SeasonalModeBanner';
import { logUserActivity, startPeriodicDatabaseSummary } from './utils/emailService';
import { startPrayerNotificationChecker } from './utils/prayerNotificationService';

import { HomePortal } from './portals/HomePortal';
import { LiveKaabaPortal } from './portals/LiveKaabaPortal';
import { LiveMadinahPortal } from './portals/LiveMadinahPortal';
import { ZiyaratChannelPortal } from './portals/ZiyaratChannelPortal';
import { QuranTilawatPortal } from './portals/QuranTilawatPortal';
import { MakkahInfoPortal } from './portals/MakkahInfoPortal';
import { MadinahInfoPortal } from './portals/MadinahInfoPortal';
import { PrayerTimesPortal } from './portals/PrayerTimesPortal';
import { HolyQuranPortal } from './portals/HolyQuranPortal';
import { DailyHadithPortal } from './portals/DailyHadithPortal';
import { DigitalTasbeehPortal } from './portals/DigitalTasbeehPortal';
import { IslamicGalleryPortal } from './portals/IslamicGalleryPortal';
import { IslamicHistoryPortal } from './portals/IslamicHistoryPortal';
import { IslamicNewsPortal } from './portals/IslamicNewsPortal';
import { SupportUsPortal } from './portals/SupportUsPortal';
import { ContactUsPortal } from './portals/ContactUsPortal';
import { AboutUsPortal } from './portals/AboutUsPortal';
import { PrivacyPolicyPortal } from './portals/PrivacyPolicyPortal';
import { TermsPortal } from './portals/TermsPortal';
import { UserProfilePortal } from './portals/UserProfilePortal';
import { IslamicQuizPortal } from './portals/IslamicQuizPortal';
import { HadithPortal } from './portals/HadithPortal';
import { AiIslamicContentPortal } from './portals/AiIslamicContentPortal';
import { AiDreamInterpreterPortal } from './portals/AiDreamInterpreterPortal';
import { ZakatCalculatorPortal } from './portals/ZakatCalculatorPortal';
import { EidPortal } from './portals/EidPortal';
import { QaaMcqHubPortal } from './portals/QaaMcqHubPortal';
import { ThreeKaabaPortal } from './portals/ThreeKaabaPortal';
import { HajjUmrahGuidePortal } from './portals/HajjUmrahGuidePortal';
import { IslamicContentStudioPortal } from './portals/IslamicContentStudioPortal';
import { HisnulMuslimPortal } from './portals/HisnulMuslimPortal';
import { Islamic100FeaturesPortal } from './portals/Islamic100FeaturesPortal';
import { GeminiChatPortal } from './portals/GeminiChatPortal';
import { MadinahMunawwarahHubPortal } from './portals/MadinahMunawwarahHubPortal';
import { MakkahMadinahSanctuariesPortal } from './portals/MakkahMadinahSanctuariesPortal';
import { AllPortalsLivePortal } from './portals/AllPortalsLivePortal';
import { IslamicMcqPortal } from './portals/IslamicMcqPortal';
import { IslamicAppsContentPortal } from './portals/IslamicAppsContentPortal';
import { DailyIslamicQuotePortal } from './portals/DailyIslamicQuotePortal';
import { DownloadSystemPortal } from './portals/DownloadSystemPortal';
import { IslamicKnowledgeHubPortal } from './portals/IslamicKnowledgeHubPortal';
import { IslamicMediaCollectionPortal } from './portals/IslamicMediaCollectionPortal';
import { IslamicDigitalWorldPortal } from './portals/IslamicDigitalWorldPortal';
import { TajdeedAiIntelligencePortal } from './portals/TajdeedAiIntelligencePortal';
import { IntroGatePortal } from './portals/IntroGatePortal';
import { GeminiApiKeyModal } from './components/GeminiApiKeyModal';
import { ErrorBoundary } from './components/ErrorBoundary';

const getInitialPortal = (): PortalId => {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (hash && isValidPortalId(hash)) {
    return hash;
  }
  const searchParams = new URLSearchParams(window.location.search);
  const portalParam = searchParams.get('portal');
  if (portalParam && isValidPortalId(portalParam)) {
    return portalParam;
  }
  return 'home';
};

export default function App() {
  const [currentPortal, setCurrentPortal] = useState<PortalId>(getInitialPortal);
  const [user, setUser] = useState<UserProfile | null>({
    id: 'u_user_default',
    name: 'Sheikh Abdul Basit',
    email: 'sheikhabdulbasit585@gmail.com',
    role: 'admin',
    bookmarks: [],
    favoriteDuas: [],
    tasbeehHistory: []
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [activeAudio, setActiveAudio] = useState<{ surah: Surah; reciter: Reciter } | null>(null);
  const [selectedQuranSurahNum, setSelectedQuranSurahNum] = useState<number>(1);
  const [language, setLanguage] = useState<Language>('en');
  const [season, setSeason] = useState<SeasonType>('auto');
  
  const [supportMessages, setSupportMessages] = useState<SupportMessage[]>(INITIAL_SUPPORT_MESSAGES);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>(INITIAL_SUBSCRIBERS);
  const [showGeminiKeyModal, setShowGeminiKeyModal] = useState(false);
  
  // Global Theme Mode: Black Background & White Structure
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('noor_theme');
      if (saved === 'light' || saved === 'dark') return saved;
      return 'dark'; // Default to Black background and White structure
    }
    return 'dark';
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('noor_theme', theme);
    }
  }, [theme]);
  
  // Periodic SQLite activity fetcher and email dispatcher to sheikhabdulbasit585@gmail.com
  useEffect(() => {
    if (user) {
      logUserActivity('User Session Active', `Sheikh Abdul Basit verified session on ISLAM IS ONE portal.`);
      const cancelPeriodicSummary = startPeriodicDatabaseSummary(15);
      return () => {
        cancelPeriodicSummary();
      };
    }
  }, [user]);

  // Background Prayer Notification System
  useEffect(() => {
    const cancelPrayerNotifications = startPrayerNotificationChecker('Makkah');
    return () => {
      cancelPrayerNotifications();
    };
  }, []);

  // Sync active portal with domain URL hash & browser back/forward history
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targetHash = `#${currentPortal}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState({ portal: currentPortal }, '', targetHash);
    }
  }, [currentPortal]);

  // Listen for browser Back/Forward (popstate & hashchange) navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      const hash = window.location.hash.replace(/^#\/?/, '').trim();
      if (hash && isValidPortalId(hash)) {
        setCurrentPortal(hash);
      } else {
        const searchParams = new URLSearchParams(window.location.search);
        const portalParam = searchParams.get('portal');
        if (portalParam && isValidPortalId(portalParam)) {
          setCurrentPortal(portalParam);
        }
      }
    };

    window.addEventListener('hashchange', handlePopState);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', handlePopState);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleSelectSurahForQuran = (num: number) => {
    setSelectedQuranSurahNum(num);
    setCurrentPortal('quran');
  };

  const handlePlayAudio = (surah: Surah, reciter: Reciter) => {
    setActiveAudio({ surah, reciter });
  };

  const handleAddSupportMessage = (msg: SupportMessage) => {
    setSupportMessages(prev => [msg, ...prev]);
  };

  return (
    <div className={`min-h-screen bg-black text-white flex flex-col font-sans selection:bg-white selection:text-black transition-colors duration-200 ${language === 'ur' || language === 'ar' ? 'dir-rtl' : 'dir-ltr'}`}>
      
      {/* Navigation - Hidden on Introduction Gate Page */}
      {currentPortal !== 'intro-gate' && (
        <Navbar
          currentPortal={currentPortal}
          setCurrentPortal={setCurrentPortal}
          user={user}
          onOpenAuth={() => setIsAuthOpen(true)}
          onLogout={() => {
            setUser(null);
          }}
          language={language}
          setLanguage={setLanguage}
          onOpenGeminiKey={() => setShowGeminiKeyModal(true)}
          theme={theme}
          setTheme={setTheme}
        />
      )}

      {/* Gemini API Key Modal */}
      <GeminiApiKeyModal
        isOpen={showGeminiKeyModal}
        onClose={() => setShowGeminiKeyModal(false)}
      />

      {/* Main Content View based on currentPortal wrapped in ErrorBoundary */}
      <main className="flex-1">
        <ErrorBoundary key={currentPortal} onReset={() => setCurrentPortal('home')}>
          {currentPortal === 'intro-gate' && (
            <IntroGatePortal 
              setCurrentPortal={setCurrentPortal}
              language={language}
              setLanguage={setLanguage}
            />
          )}
          {currentPortal === 'home' && (
            <HomePortal 
              setCurrentPortal={setCurrentPortal} 
              language={language}
            />
          )}
          {currentPortal === 'live-kaaba' && <LiveKaabaPortal />}
          {currentPortal === 'live-madinah' && <LiveMadinahPortal />}
          {currentPortal === 'ziyarat' && <ZiyaratChannelPortal />}
          {currentPortal === 'tilawat' && <QuranTilawatPortal onPlayAudio={handlePlayAudio} />}
          {currentPortal === 'makkah' && <MakkahInfoPortal />}
          {currentPortal === 'madinah' && <MadinahInfoPortal />}
          {currentPortal === 'prayer-times' && <PrayerTimesPortal />}
          {currentPortal === 'quran' && <HolyQuranPortal initialSurahNumber={selectedQuranSurahNum} onPlayAudio={handlePlayAudio} />}
          {currentPortal === 'quran-video-portal' && <HolyQuranPortal initialSurahNumber={selectedQuranSurahNum} onPlayAudio={handlePlayAudio} />}
          {currentPortal === 'daily-hadith' && <DailyHadithPortal setCurrentPortal={setCurrentPortal} />}
          {currentPortal === 'tasbeeh' && <DigitalTasbeehPortal />}
          {currentPortal === 'gallery' && <IslamicGalleryPortal />}
          {currentPortal === 'news' && <IslamicNewsPortal />}
          {currentPortal === 'history' && <IslamicHistoryPortal />}
          {currentPortal === 'support' && <SupportUsPortal onAddSupportMessage={handleAddSupportMessage} />}
          {currentPortal === 'contact' && <ContactUsPortal />}
          {currentPortal === 'about' && <AboutUsPortal />}
          {currentPortal === 'privacy' && <PrivacyPolicyPortal />}
          {currentPortal === 'terms' && <TermsPortal />}
          {currentPortal === 'profile' && (
            <UserProfilePortal 
              user={user} 
              onOpenAuth={() => setIsAuthOpen(true)} 
              setCurrentPortal={setCurrentPortal}
              onSelectSurahForQuran={handleSelectSurahForQuran}
            />
          )}
          {currentPortal === 'admin' && (
            <UserProfilePortal 
              user={user} 
              onOpenAuth={() => setIsAuthOpen(true)} 
              setCurrentPortal={setCurrentPortal}
              onSelectSurahForQuran={handleSelectSurahForQuran}
            />
          )}
          {currentPortal === 'quiz' && <IslamicQuizPortal />}
          {currentPortal === 'hadith' && <HadithPortal />}
          {currentPortal === 'ai-content' && <AiIslamicContentPortal />}
          {currentPortal === 'ai-dream' && <AiDreamInterpreterPortal setCurrentPortal={setCurrentPortal} />}
          {currentPortal === 'zakat' && <ZakatCalculatorPortal />}
          {currentPortal === 'eid' && <EidPortal />}
          {currentPortal === 'qa-mcq-hub' && <QaaMcqHubPortal />}
          {currentPortal === 'three-kaaba' && <ThreeKaabaPortal setCurrentPortal={setCurrentPortal} />}
          {currentPortal === 'hajj-umrah-guide' && <HajjUmrahGuidePortal />}
          {currentPortal === 'islamic-content-studio' && <IslamicContentStudioPortal setCurrentPortal={setCurrentPortal} />}
          {(currentPortal === 'hisnul-muslim' || currentPortal === 'duas') && <HisnulMuslimPortal setCurrentPortal={setCurrentPortal} />}
          {currentPortal === 'islamic-100-features' && <Islamic100FeaturesPortal setCurrentPortal={setCurrentPortal} />}
          {currentPortal === 'ai-chat' && <TajdeedAiIntelligencePortal setCurrentPortal={setCurrentPortal} />}
          {currentPortal === 'madinah-munawwarah-hub' && <MadinahMunawwarahHubPortal setCurrentPortal={setCurrentPortal} />}
          {currentPortal === 'makkah-madinah-hub' && <MakkahMadinahSanctuariesPortal setCurrentPortal={setCurrentPortal} />}
          {currentPortal === 'all-portals-live' && (
            <AllPortalsLivePortal 
              setCurrentPortal={setCurrentPortal}
              language={language}
            />
          )}
          {currentPortal === 'islamic-mcq-portal' && (
            <IslamicMcqPortal 
              setCurrentPortal={setCurrentPortal}
              language={language}
            />
          )}
          {currentPortal === 'islamic-apps-content' && (
            <IslamicAppsContentPortal 
              setCurrentPortal={setCurrentPortal}
              language={language}
            />
          )}
          {currentPortal === 'daily-islamic-quote' && (
            <DailyIslamicQuotePortal 
              setCurrentPortal={setCurrentPortal}
            />
          )}
          {currentPortal === 'downloads' && (
            <DownloadSystemPortal />
          )}
          {currentPortal === 'islamic-knowledge-hub' && (
            <IslamicKnowledgeHubPortal setCurrentPortal={setCurrentPortal} />
          )}
          {currentPortal === 'islamic-media-collection' && (
            <IslamicMediaCollectionPortal setCurrentPortal={setCurrentPortal} />
          )}
          {currentPortal === 'islamic-digital-world' && (
            <IslamicDigitalWorldPortal setCurrentPortal={setCurrentPortal} />
          )}
          {currentPortal === 'tajdeed-ai' && (
            <TajdeedAiIntelligencePortal setCurrentPortal={setCurrentPortal} />
          )}
          {/* Universal safe fallback for any unrecognized portal state */}
          {!isValidPortalId(currentPortal) && (
            <HomePortal 
              setCurrentPortal={setCurrentPortal} 
              language={language}
            />
          )}
        </ErrorBoundary>
      </main>

      {/* Footer - Hidden on Introduction Gate Page */}
      {currentPortal !== 'intro-gate' && (
        <Footer setCurrentPortal={setCurrentPortal} />
      )}

      {/* Audio Player Modal */}
      <AudioPlayerModal
        surah={activeAudio?.surah || null}
        reciter={activeAudio?.reciter || null}
        onClose={() => setActiveAudio(null)}
        onSelectReciter={(newReciter) => setActiveAudio(prev => prev ? { ...prev, reciter: newReciter } : null)}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={(newUser) => setUser(newUser)}
      />

    </div>
  );
}
