import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Trophy,
  Smartphone,
  Send,
  Crown,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import { getSiteSettings, getMainLogo, SiteSettings } from '../lib/settings';

interface HeroProps {
  onPlayClickSound?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPlayClickSound }) => {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(getSiteSettings());
  const [mainLogo, setMainLogo] = useState<string | null>(getMainLogo());

  useEffect(() => {
    const handleSettingsUpdate = () => {
      setSiteSettings(getSiteSettings());
    };
    const handleLogoUpdate = () => {
      setMainLogo(getMainLogo());
    };

    window.addEventListener('gameshack_settings_updated', handleSettingsUpdate);
    window.addEventListener('gameshack_logo_updated', handleLogoUpdate);

    return () => {
      window.removeEventListener('gameshack_settings_updated', handleSettingsUpdate);
      window.removeEventListener('gameshack_logo_updated', handleLogoUpdate);
    };
  }, []);

  return (
    <section id="hero" className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      
      {/* Background Ambient Gold Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] sm:w-[600px] sm:h-[600px] bg-gradient-to-tr from-amber-500/15 via-yellow-500/10 to-transparent rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-1/3 left-10 w-48 h-48 bg-amber-600/10 rounded-full blur-[90px] pointer-events-none z-0"></div>
      <div className="absolute top-1/2 right-10 w-64 h-64 bg-yellow-400/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">

          {/* Top Verification Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-zinc-900/90 border border-amber-500/40 shadow-[0_0_25px_rgba(255,215,0,0.2)] mb-8"
          >
            <Crown className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="text-xs sm:text-sm font-bold text-amber-300 tracking-wide uppercase">
              #1 TAMIL NADU PREMIUM GAMING COMMUNITY
            </span>
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></div>
          </motion.div>

          {/* Center Main Logo Frame Component - Public Clean Mode */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mb-6 group flex flex-col items-center"
          >
            {/* Ambient Gold Aura Behind Logo Frame */}
            <div className="absolute -inset-6 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-600 opacity-85 blur-2xl group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
            
            {/* Glowing Gold Frame Container */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-2xl p-1.5 bg-gradient-to-b from-amber-300 via-yellow-500 to-amber-800 shadow-[0_0_70px_rgba(255,215,0,0.6)]">
              <div className="w-full h-full rounded-[14px] overflow-hidden bg-black flex flex-col items-center justify-center border-2 border-amber-400 relative p-4">
                
                {mainLogo ? (
                  /* Display Exact Uploaded Image - Centered and High Quality */
                  <div className="relative w-full h-full flex items-center justify-center">
                    <img
                      src={mainLogo}
                      alt={siteSettings.siteTitle}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ) : (
                  /* Default High-Class Gold Emblem */
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-amber-400/20 via-yellow-500/10 to-amber-700/30 border-2 border-amber-400/60 flex items-center justify-center text-amber-300 mb-4 shadow-[0_0_30px_rgba(255,215,0,0.3)]">
                      <Crown className="w-12 h-12 sm:w-16 sm:h-16 text-amber-400" />
                    </div>
                    <p className="text-sm sm:text-base font-black text-gold-gradient uppercase tracking-widest">
                      {siteSettings.siteTitle}
                    </p>
                    <p className="text-[10px] sm:text-xs text-amber-300/80 font-extrabold uppercase tracking-wider mt-1">
                      OFFICIAL EMBLEM
                    </p>
                  </div>
                )}

              </div>
            </div>
          </motion.div>

          {/* Title: GAMESHACK TAMIL */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[5.5rem] font-black tracking-tight text-white uppercase mb-4 leading-none"
          >
            <span className="text-gold-shine drop-shadow-[0_0_45px_rgba(255,215,0,0.5)]">
              {siteSettings.siteTitle}
            </span>
          </motion.h1>

          {/* Subtitle: PREMIUM • TRUSTED • VERIFIED */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg sm:text-2xl md:text-3xl font-extrabold text-amber-400 tracking-widest sm:tracking-[0.25em] uppercase mb-8 drop-shadow-[0_2px_15px_rgba(212,175,55,0.4)]"
          >
            {siteSettings.siteSubtitle}
          </motion.p>

          {/* Brief Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="max-w-2xl text-base sm:text-lg text-zinc-300 font-medium leading-relaxed mb-10"
          >
            {siteSettings.siteDescription}
          </motion.p>

          {/* Two Large Glowing Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="w-full max-w-xl sm:max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14"
          >
            <a
              href={siteSettings.telegramChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onPlayClickSound}
              className="btn-gold-glow group py-5 px-6 rounded-2xl text-black font-black text-base uppercase tracking-wider flex items-center justify-center space-x-3 shadow-[0_0_30px_rgba(255,215,0,0.4)] hover:shadow-[0_0_50px_rgba(255,215,0,0.7)] transition-all active:scale-95"
            >
              <Send className="w-6 h-6 fill-black group-hover:scale-110 transition-transform" />
              <span>JOIN TELEGRAM CHANNEL</span>
            </a>

            <a
              href={siteSettings.telegramContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onPlayClickSound}
              className="group py-5 px-6 rounded-2xl border-2 border-amber-400 bg-zinc-950/90 hover:bg-amber-500/15 text-amber-300 hover:text-amber-200 font-black text-base uppercase tracking-wider flex items-center justify-center space-x-3 shadow-[0_0_25px_rgba(255,215,0,0.25)] hover:shadow-[0_0_45px_rgba(255,215,0,0.5)] transition-all active:scale-95"
            >
              <Zap className="w-6 h-6 text-amber-400 fill-amber-400 group-hover:scale-110 transition-transform" />
              <span>DIRECT TELEGRAM CONTACT</span>
            </a>
          </motion.div>

          {/* Trust Highlights Grid Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-left"
          >
            <div className="glass-card-gold p-4 rounded-xl flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase">100% Conqueror</p>
                <p className="text-[10px] text-zinc-400">Guaranteed Tier</p>
              </div>
            </div>

            <div className="glass-card-gold p-4 rounded-xl flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase">Android & iOS</p>
                <p className="text-[10px] text-zinc-400">No Root Required</p>
              </div>
            </div>

            <div className="glass-card-gold p-4 rounded-xl flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase">100% Safe</p>
                <p className="text-[10px] text-zinc-400">Anti-Ban Record</p>
              </div>
            </div>

            <div className="glass-card-gold p-4 rounded-xl flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase">24/7 Fast Support</p>
                <p className="text-[10px] text-zinc-400">Tamil & English</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
