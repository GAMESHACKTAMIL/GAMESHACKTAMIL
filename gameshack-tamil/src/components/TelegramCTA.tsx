import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageSquare, Copy, Check, QrCode, ExternalLink, Sparkles, Users } from 'lucide-react';
import { getSiteSettings, SiteSettings } from '../lib/settings';

interface TelegramCTAProps {
  onOpenQR: () => void;
  onPlayClickSound?: () => void;
}

export const TelegramCTA: React.FC<TelegramCTAProps> = ({ onOpenQR, onPlayClickSound }) => {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(getSiteSettings());
  const [copiedChannel, setCopiedChannel] = useState(false);
  const [copiedContact, setCopiedContact] = useState(false);

  useEffect(() => {
    const handleSettingsUpdate = () => setSiteSettings(getSiteSettings());
    window.addEventListener('gameshack_settings_updated', handleSettingsUpdate);
    return () => window.removeEventListener('gameshack_settings_updated', handleSettingsUpdate);
  }, []);

  const copyToClipboard = (text: string, type: 'channel' | 'contact') => {
    navigator.clipboard.writeText(text);
    if (onPlayClickSound) onPlayClickSound();
    
    if (type === 'channel') {
      setCopiedChannel(true);
      setTimeout(() => setCopiedChannel(false), 2500);
    } else {
      setCopiedContact(true);
      setTimeout(() => setCopiedContact(false), 2500);
    }
  };

  return (
    <section id="telegram-links" className="relative py-20 sm:py-28 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden border-y border-amber-500/30">
      
      {/* Background Gold Shimmer Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/20 via-yellow-400/10 to-amber-700/20 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-black uppercase tracking-widest mb-4 shadow-[0_0_15px_rgba(255,215,0,0.2)]">
            <Send className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>OFFICIAL TELEGRAM HUB</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            CONNECT WITH <span className="text-gold-shine">{siteSettings.siteTitle}</span>
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Join our official Telegram community for daily proof updates, instant Conqueror rank boosts, and 24/7 direct admin support.
          </p>
        </div>

        {/* TWO LARGE PROMINENT BUTTONS CONTAINER */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          
          {/* BUTTON 1: JOIN TELEGRAM CHANNEL */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="glass-card-gold relative p-8 rounded-3xl border-2 border-amber-400/60 shadow-[0_0_35px_rgba(255,215,0,0.25)] flex flex-col justify-between overflow-hidden group"
          >
            <div className="absolute top-0 right-0 px-4 py-1 rounded-bl-2xl bg-amber-400 text-black font-extrabold text-[10px] uppercase tracking-widest flex items-center space-x-1">
              <Users className="w-3 h-3 fill-black" />
              <span>OFFICIAL CHANNEL</span>
            </div>

            <div className="mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 p-[2px] shadow-xl mb-5 group-hover:rotate-6 transition-transform">
                <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center text-amber-400">
                  <Send className="w-8 h-8 fill-amber-400" />
                </div>
              </div>

              <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-2">
                JOIN TELEGRAM CHANNEL
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                Access daily proof screenshots, instant game updates, exclusive giveaways, and verified customer testimonials.
              </p>

              <div className="flex items-center space-x-2 text-xs font-semibold text-amber-300 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 w-fit">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>25,000+ Active Members</span>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={siteSettings.telegramChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onPlayClickSound}
                className="btn-gold-glow w-full py-4 px-6 rounded-2xl text-black font-black text-sm uppercase tracking-widest flex items-center justify-center space-x-3 shadow-xl active:scale-95 transition-all"
              >
                <Send className="w-5 h-5 fill-black" />
                <span>JOIN TELEGRAM CHANNEL</span>
                <ExternalLink className="w-4 h-4 text-black" />
              </a>

              <button
                onClick={() => copyToClipboard(siteSettings.telegramChannelUrl, 'channel')}
                className="w-full py-2.5 px-4 rounded-xl border border-zinc-800 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-amber-300 text-xs font-semibold flex items-center justify-center space-x-2 transition-colors"
              >
                {copiedChannel ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Channel Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Channel Link</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* BUTTON 2: DIRECT TELEGRAM CONTACT */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="glass-card-gold relative p-8 rounded-3xl border-2 border-amber-400/60 shadow-[0_0_35px_rgba(255,215,0,0.25)] flex flex-col justify-between overflow-hidden group"
          >
            <div className="absolute top-0 right-0 px-4 py-1 rounded-bl-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-extrabold text-[10px] uppercase tracking-widest flex items-center space-x-1">
              <Sparkles className="w-3 h-3 fill-black" />
              <span>DIRECT ADMIN CHAT</span>
            </div>

            <div className="mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 p-[2px] shadow-xl mb-5 group-hover:-rotate-6 transition-transform">
                <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center text-amber-400">
                  <MessageSquare className="w-8 h-8 fill-amber-400" />
                </div>
              </div>

              <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-2">
                DIRECT TELEGRAM CONTACT
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                Speak directly with official {siteSettings.siteTitle} admin for instant order placement, custom inquiries, and setup help.
              </p>

              <div className="flex items-center space-x-2 text-xs font-semibold text-amber-300 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 w-fit">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                <span>Admin Online • Handle: {siteSettings.telegramContactHandle}</span>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={siteSettings.telegramContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onPlayClickSound}
                className="btn-gold-glow w-full py-4 px-6 rounded-2xl text-black font-black text-sm uppercase tracking-widest flex items-center justify-center space-x-3 shadow-xl active:scale-95 transition-all"
              >
                <MessageSquare className="w-5 h-5 fill-black" />
                <span>DIRECT TELEGRAM CONTACT</span>
                <ExternalLink className="w-4 h-4 text-black" />
              </a>

              <button
                onClick={() => copyToClipboard(siteSettings.telegramContactHandle, 'contact')}
                className="w-full py-2.5 px-4 rounded-xl border border-zinc-800 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-amber-300 text-xs font-semibold flex items-center justify-center space-x-2 transition-colors"
              >
                {copiedContact ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Handle {siteSettings.telegramContactHandle} Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Admin Handle ({siteSettings.telegramContactHandle})</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

        </div>

        {/* Bottom QR Code Scan Banner */}
        <div className="glass-card-gold p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between border border-amber-500/30">
          <div className="flex items-center space-x-4 mb-4 sm:mb-0">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-black text-white uppercase">Scanning on Mobile?</h4>
              <p className="text-xs text-zinc-400">Open mobile scanner or Telegram app camera to connect instantly.</p>
            </div>
          </div>

          <button
            onClick={onOpenQR}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-extrabold text-xs tracking-wider uppercase hover:opacity-90 transition-opacity"
          >
            VIEW QR CODES
          </button>
        </div>

      </div>
    </section>
  );
};
