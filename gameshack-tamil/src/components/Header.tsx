import React, { useState, useEffect } from 'react';
import { Send, Sparkles, Volume2, VolumeX, Menu, X, ExternalLink, Crown } from 'lucide-react';
import { getSiteSettings, getMainLogo, SiteSettings } from '../lib/settings';

interface HeaderProps {
  particlesEnabled: boolean;
  setParticlesEnabled: (val: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean) => void;
  onOpenQR: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  particlesEnabled,
  setParticlesEnabled,
  soundEnabled,
  setSoundEnabled,
  onOpenQR,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(getSiteSettings());
  const [customLogo, setCustomLogo] = useState<string | null>(getMainLogo());

  useEffect(() => {
    const handleSettingsUpdate = () => setSiteSettings(getSiteSettings());
    const handleLogoUpdate = () => setCustomLogo(getMainLogo());

    window.addEventListener('gameshack_settings_updated', handleSettingsUpdate);
    window.addEventListener('gameshack_logo_updated', handleLogoUpdate);

    return () => {
      window.removeEventListener('gameshack_settings_updated', handleSettingsUpdate);
      window.removeEventListener('gameshack_logo_updated', handleLogoUpdate);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-500/20 bg-black/80 backdrop-blur-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left Brand Identity */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-700 p-[1.5px] shadow-[0_0_20px_rgba(255,215,0,0.4)] group-hover:shadow-[0_0_30px_rgba(255,215,0,0.7)] transition-all duration-300">
              <div className="w-full h-full bg-black rounded-[10px] overflow-hidden flex items-center justify-center">
                {customLogo ? (
                  <img
                    src={customLogo}
                    alt={siteSettings.siteTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <Crown className="w-6 h-6 text-amber-400" />
                )}
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-wider text-gold-gradient uppercase">
                  {siteSettings.siteTitle}
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping mr-1.5"></span>
                  VERIFIED
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-amber-400/80 font-medium tracking-widest uppercase">
                {siteSettings.siteSubtitle}
              </p>
            </div>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a href="#hero" className="text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors">
              Home
            </a>
            <a href="#proofs" className="text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors">
              Proofs
            </a>
            <a href="#why-choose-us" className="text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors">
              Why Us
            </a>
            <a href="#telegram-links" className="text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors">
              Telegram
            </a>
            <a href="#faq" className="text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors">
              FAQ
            </a>
            <a href="#contact" className="text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors">
              Contact
            </a>
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Toggle Particle Effects */}
            <button
              onClick={() => setParticlesEnabled(!particlesEnabled)}
              title={particlesEnabled ? "Disable floating particle embers" : "Enable floating particle embers"}
              className={`p-2.5 rounded-xl border transition-all text-xs font-medium flex items-center space-x-1.5 ${
                particlesEnabled
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 shadow-[0_0_12px_rgba(255,215,0,0.2)]'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-amber-300'
              }`}
            >
              <Sparkles className={`w-4 h-4 ${particlesEnabled ? 'text-amber-400 animate-spin-slow' : ''}`} />
            </button>

            {/* Toggle Sound FX */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? "Mute interactive audio clicks" : "Enable interactive audio clicks"}
              className={`p-2.5 rounded-xl border transition-all text-xs font-medium ${
                soundEnabled
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 shadow-[0_0_12px_rgba(255,215,0,0.2)]'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-amber-300'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* QR Scan Modal Trigger */}
            <button
              onClick={onOpenQR}
              className="px-3 py-2 rounded-xl border border-amber-500/30 bg-zinc-900/80 hover:bg-amber-500/10 text-amber-300 text-xs font-semibold tracking-wide transition-all"
            >
              Scan QR
            </button>

            {/* Direct Telegram Admin Chat Header CTA */}
            <a
              href={siteSettings.telegramContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-glow px-4 py-2.5 rounded-xl text-black font-extrabold text-xs tracking-wider flex items-center space-x-2 transition-transform active:scale-95"
            >
              <Send className="w-3.5 h-3.5 fill-black" />
              <span>DIRECT ADMIN</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={onOpenQR}
              className="px-2.5 py-1.5 rounded-lg border border-amber-500/30 bg-zinc-900 text-amber-300 text-[11px] font-bold"
            >
              QR
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border border-amber-500/30 bg-zinc-900 text-amber-400 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-amber-500/30 bg-black/95 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-4 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 text-center text-sm pt-2">
            <a
              href="#hero"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-amber-400 hover:border-amber-500/40"
            >
              Home
            </a>
            <a
              href="#proofs"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-amber-400 hover:border-amber-500/40"
            >
              Proofs
            </a>
            <a
              href="#why-choose-us"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-amber-400 hover:border-amber-500/40"
            >
              Why Us
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-amber-400 hover:border-amber-500/40"
            >
              FAQ
            </a>
          </div>

          <div className="pt-2 grid grid-cols-1 gap-2">
            <a
              href={siteSettings.telegramChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full p-3 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black font-extrabold text-xs uppercase text-center flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4 fill-black" />
              <span>JOIN TELEGRAM CHANNEL</span>
            </a>
            <a
              href={siteSettings.telegramContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full p-3 rounded-xl border border-amber-400/60 bg-black text-amber-300 font-extrabold text-xs uppercase text-center flex items-center justify-center space-x-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>DIRECT TELEGRAM CONTACT</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
