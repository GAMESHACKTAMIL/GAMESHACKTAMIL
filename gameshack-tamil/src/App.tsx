import React, { useState, useEffect } from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LiveActivityTicker } from './components/LiveActivityTicker';
import { Stats } from './components/Stats';
import { WhyChooseUs } from './components/WhyChooseUs';
import { PaymentProofs } from './components/PaymentProofs';
import { TelegramCTA } from './components/TelegramCTA';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { StickyMobileCTA } from './components/StickyMobileCTA';
import { QRCodeModal } from './components/QRCodeModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboard } from './components/AdminDashboard';
import { isAdminAuthenticated, setAdminAuthenticated } from './lib/settings';
import { soundFX } from './utils/sound';

export default function App() {
  const [particlesEnabled, setParticlesEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  // Route state
  const [isAdminRoute, setIsAdminRoute] = useState(false);
  const [authenticated, setAuthenticated] = useState(() => isAdminAuthenticated());

  const handlePlayClickSound = () => {
    if (soundEnabled) {
      soundFX.playClick();
    }
  };

  // Check URL pathname or hash for /admin
  useEffect(() => {
    const checkRoute = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();

      const isAdmin = path === '/admin' || path === '/admin/' || hash === '#admin' || hash === '#/admin';
      setIsAdminRoute(isAdmin);
      setAuthenticated(isAdminAuthenticated());
    };

    checkRoute();
    window.addEventListener('hashchange', checkRoute);
    window.addEventListener('popstate', checkRoute);
    return () => {
      window.removeEventListener('hashchange', checkRoute);
      window.removeEventListener('popstate', checkRoute);
    };
  }, []);

  const handleNavigatePublic = () => {
    handlePlayClickSound();
    if (window.location.pathname.toLowerCase().includes('/admin') || window.location.hash.includes('admin')) {
      window.history.pushState({}, '', '/');
    }
    setIsAdminRoute(false);
  };

  const handleLogout = () => {
    handlePlayClickSound();
    setAdminAuthenticated(false);
    setAuthenticated(false);
    handleNavigatePublic();
  };

  // ROUTE 1: ADMIN ROUTE (/admin)
  if (isAdminRoute) {
    if (authenticated) {
      return (
        <AdminDashboard
          onLogout={handleLogout}
          onViewPublicSite={handleNavigatePublic}
          onPlayClickSound={handlePlayClickSound}
        />
      );
    }

    // Unauthenticated on /admin -> Show standalone Admin Login page
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden selection:bg-amber-400 selection:text-black">
        <ParticleBackground enabled={particlesEnabled} />
        
        <div className="relative z-10 w-full max-w-md p-4">
          <AdminLoginModal
            isOpen={true}
            isStandalone={true}
            onClose={handleNavigatePublic}
            onSuccess={() => {
              setAuthenticated(true);
            }}
            onPlayClickSound={handlePlayClickSound}
          />
        </div>
      </div>
    );
  }

  // ROUTE 2: PUBLIC WEBSITE (DEFAULT AT /)
  return (
    <div className="min-h-screen bg-black text-white relative selection:bg-amber-400 selection:text-black">
      {/* Floating Gold Embers Particle Background */}
      <ParticleBackground enabled={particlesEnabled} />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Header */}
        <Header
          particlesEnabled={particlesEnabled}
          setParticlesEnabled={setParticlesEnabled}
          soundEnabled={soundEnabled}
          setSoundEnabled={setSoundEnabled}
          onOpenQR={() => {
            handlePlayClickSound();
            setQrModalOpen(true);
          }}
        />

        {/* Main Landing Page Content */}
        <main className="flex-grow">
          {/* Section 1: Hero */}
          <Hero onPlayClickSound={handlePlayClickSound} />

          {/* Section 2: Animated Premium Statistics */}
          <Stats />

          {/* Real-time Activity Ticker */}
          <LiveActivityTicker />

          {/* Section 3: Why Choose Us */}
          <WhyChooseUs />

          {/* Section 4: Verified Proofs Gallery (Conqueror, Payment, Feedback) */}
          <PaymentProofs onPlayClickSound={handlePlayClickSound} />

          {/* Section 5: Official Telegram CTAs */}
          <TelegramCTA
            onOpenQR={() => {
              handlePlayClickSound();
              setQrModalOpen(true);
            }}
            onPlayClickSound={handlePlayClickSound}
          />

          {/* FAQ Accordion */}
          <FAQSection />
        </main>

        {/* Section 6: Footer */}
        <Footer />

        {/* Fixed Mobile Bottom Action Bar */}
        <StickyMobileCTA onPlayClickSound={handlePlayClickSound} />

        {/* Mobile / Desktop Scan QR Modal */}
        <QRCodeModal
          isOpen={qrModalOpen}
          onClose={() => setQrModalOpen(false)}
        />
      </div>
    </div>
  );
}
