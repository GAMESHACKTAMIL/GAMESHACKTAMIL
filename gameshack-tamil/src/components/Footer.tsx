import React, { useState, useEffect } from 'react';
import { ArrowUp, Send, ShieldCheck, Crown, MessageSquare, ExternalLink } from 'lucide-react';
import { getSiteSettings, getMainLogo, SiteSettings } from '../lib/settings';

export const Footer: React.FC = () => {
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative bg-zinc-950 border-t border-amber-500/30 pt-16 pb-24 sm:pb-12 overflow-hidden text-zinc-400">
      
      {/* Background Gold Accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-32 bg-amber-500/5 blur-[90px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-800">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-700 p-[1.5px] shadow-[0_0_15px_rgba(255,215,0,0.3)]">
                <div className="w-full h-full bg-black rounded-[10px] overflow-hidden flex items-center justify-center">
                  {customLogo ? (
                    <img
                      src={customLogo}
                      alt={siteSettings.siteTitle}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <Crown className="w-5 h-5 text-amber-400" />
                  )}
                </div>
              </div>
              <span className="font-black text-2xl tracking-wider text-gold-gradient uppercase">
                {siteSettings.siteTitle}
              </span>
            </div>

            {/* Subtitle required: PREMIUM • TRUSTED • VERIFIED */}
            <p className="text-sm font-black text-amber-400 tracking-[0.2em] uppercase">
              {siteSettings.siteSubtitle}
            </p>

            <p className="text-xs text-zinc-400 max-w-md leading-relaxed">
              The ultimate destination for Tamil mobile gamers seeking 100% verified Conqueror rank assistance, safe anti-ban support, and round-the-clock admin guidance.
            </p>

            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Verified Official Community</span>
            </div>
          </div>

          {/* Direct Telegram Links */}
          <div id="telegram-links" className="md:col-span-6 space-y-4">
            <h4 className="text-sm font-black text-white uppercase tracking-wider">
              TELEGRAM QUICK DIRECT LINKS
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={siteSettings.telegramChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-zinc-900 border border-amber-500/30 hover:border-amber-400 text-zinc-200 hover:text-amber-300 flex items-center justify-between text-xs font-bold transition-all"
              >
                <div className="flex items-center space-x-2">
                  <Send className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>Telegram Channel</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
              </a>

              <a
                href={siteSettings.telegramContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-zinc-900 border border-amber-500/30 hover:border-amber-400 text-zinc-200 hover:text-amber-300 flex items-center justify-between text-xs font-bold transition-all"
              >
                <div className="flex items-center space-x-2">
                  <MessageSquare className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>Direct Admin Chat</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
              </a>
            </div>

            <p className="text-[11px] text-zinc-500">
              Admin Telegram Handle: <span className="text-amber-300 font-bold">{siteSettings.telegramContactHandle}</span> (Online 24/7)
            </p>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <p className="text-zinc-500 text-center sm:text-left">
              © {new Date().getFullYear()} <span className="text-amber-400 font-bold">{siteSettings.siteTitle}</span>. All rights reserved.
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="px-4 py-2 rounded-xl bg-zinc-900 border border-amber-500/30 hover:border-amber-400 text-amber-300 hover:text-amber-200 font-bold text-xs flex items-center space-x-2 transition-all shadow-md"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
