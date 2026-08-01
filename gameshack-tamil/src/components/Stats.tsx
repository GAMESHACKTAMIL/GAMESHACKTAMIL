import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Headset, ShieldCheck, Smartphone, Sparkles, CheckCircle2 } from 'lucide-react';
import { getSiteSettings, SiteSettings } from '../lib/settings';

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  suffix = '',
  prefix = '',
  duration = 2,
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Easing function (easeOutExpo)
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * value));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-mono">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const Stats: React.FC = () => {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(getSiteSettings());

  useEffect(() => {
    const handleSettingsUpdate = () => setSiteSettings(getSiteSettings());
    window.addEventListener('gameshack_settings_updated', handleSettingsUpdate);
    return () => window.removeEventListener('gameshack_settings_updated', handleSettingsUpdate);
  }, []);

  const parseNum = (str?: string, fallback = 10000) => {
    if (!str) return fallback;
    const num = parseInt(str.replace(/[^0-9]/g, ''), 10);
    return isNaN(num) ? fallback : num;
  };

  return (
    <section id="stats" className="relative py-12 sm:py-16 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden border-y border-amber-500/20">
      
      {/* Background Ambient Gold Glow Effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-yellow-400/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Glowing Glass Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* Card 1: Happy Customers */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative p-6 rounded-2xl bg-zinc-950/80 backdrop-blur-xl border border-amber-500/30 hover:border-amber-400/80 transition-all duration-300 shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:shadow-[0_0_35px_rgba(255,215,0,0.3)] hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-amber-400/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>

            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400/20 via-yellow-500/15 to-amber-700/30 border border-amber-400/50 flex items-center justify-center text-amber-300 shadow-[0_0_15px_rgba(255,215,0,0.25)] group-hover:scale-110 transition-transform duration-300">
                <Users className="w-6 h-6" />
              </div>
              <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                <span>Verified</span>
              </span>
            </div>

            <div>
              <h3 className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500 tracking-tight mb-1">
                <AnimatedNumber value={parseNum(siteSettings.statHappyCustomers, 10000)} suffix="+" />
              </h3>
              <p className="text-sm font-extrabold text-zinc-200 uppercase tracking-wide">
                Happy Customers
              </p>
            </div>
          </motion.div>

          {/* Card 2: Premium Support */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative p-6 rounded-2xl bg-zinc-950/80 backdrop-blur-xl border border-amber-500/30 hover:border-amber-400/80 transition-all duration-300 shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:shadow-[0_0_35px_rgba(255,215,0,0.3)] hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-amber-400/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>

            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400/20 via-yellow-500/15 to-amber-700/30 border border-amber-400/50 flex items-center justify-center text-amber-300 shadow-[0_0_15px_rgba(255,215,0,0.25)] group-hover:scale-110 transition-transform duration-300">
                <Headset className="w-6 h-6" />
              </div>
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[10px] font-extrabold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Active</span>
              </span>
            </div>

            <div>
              <h3 className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500 tracking-tight mb-1">
                {siteSettings.statSupportTime || '24/7'}
              </h3>
              <p className="text-sm font-extrabold text-zinc-200 uppercase tracking-wide">
                Premium Support
              </p>
            </div>
          </motion.div>

          {/* Card 3: Trusted Service */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group relative p-6 rounded-2xl bg-zinc-950/80 backdrop-blur-xl border border-amber-500/30 hover:border-amber-400/80 transition-all duration-300 shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:shadow-[0_0_35px_rgba(255,215,0,0.3)] hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-amber-400/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>

            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400/20 via-yellow-500/15 to-amber-700/30 border border-amber-400/50 flex items-center justify-center text-amber-300 shadow-[0_0_15px_rgba(255,215,0,0.25)] group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
                <CheckCircle2 className="w-3 h-3 text-amber-400" />
                <span>Guaranteed</span>
              </span>
            </div>

            <div>
              <h3 className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500 tracking-tight mb-1">
                <AnimatedNumber value={parseNum(siteSettings.statGuarantee, 100)} suffix="%" duration={1.8} />
              </h3>
              <p className="text-sm font-extrabold text-zinc-200 uppercase tracking-wide">
                Trusted Service
              </p>
            </div>
          </motion.div>

          {/* Card 4: Supported Devices */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="group relative p-6 rounded-2xl bg-zinc-950/80 backdrop-blur-xl border border-amber-500/30 hover:border-amber-400/80 transition-all duration-300 shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:shadow-[0_0_35px_rgba(255,215,0,0.3)] hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-amber-400/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>

            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400/20 via-yellow-500/15 to-amber-700/30 border border-amber-400/50 flex items-center justify-center text-amber-300 shadow-[0_0_15px_rgba(255,215,0,0.25)] group-hover:scale-110 transition-transform duration-300">
                <Smartphone className="w-6 h-6" />
              </div>
              <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
                <span>All Devices</span>
              </span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500 tracking-tight mb-1 uppercase">
                {siteSettings.statPlatforms || 'Android & iOS'}
              </h3>
              <p className="text-sm font-extrabold text-zinc-200 uppercase tracking-wide">
                Supported Devices
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
