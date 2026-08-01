import React from 'react';
import { motion } from 'motion/react';
import { Crown, Smartphone, Star, Zap, Shield, Lock, CheckCircle, Sparkles } from 'lucide-react';
import { FEATURES_DATA } from '../data/content';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us" className="relative py-20 sm:py-28 bg-black overflow-hidden">
      
      {/* Background radial gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-extrabold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>UNMATCHED QUALITY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase mb-4">
            WHY CHOOSE <span className="text-gold-gradient">GAMESHACK TAMIL</span>?
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            We provide high-tier gaming support, conqueror rank assistance, and safe anti-ban solutions crafted specifically for Tamil gamers.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Feature 1: 100% Conqueror Guarantee */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card-gold p-8 rounded-2xl relative overflow-hidden group border border-amber-500/30 hover:border-amber-400 transition-all duration-300"
          >
            <div className="flex items-start space-x-5">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400/20 via-yellow-500/20 to-amber-700/20 border border-amber-400/50 flex items-center justify-center text-amber-400 shadow-[0_0_25px_rgba(255,215,0,0.25)] group-hover:scale-110 transition-transform duration-300">
                <Crown className="w-8 h-8 text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold text-amber-400 tracking-wider uppercase bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/30">
                    GUARANTEED TIER
                  </span>
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide mb-3 group-hover:text-amber-300 transition-colors">
                  100% Conqueror Guarantee
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Rank up safely to Conqueror frame with battle-tested methods, verified gameplay strategies, and zero ban record. Engineered for players aiming for top leaderboards.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Feature 2: Android & iOS Available */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card-gold p-8 rounded-2xl relative overflow-hidden group border border-amber-500/30 hover:border-amber-400 transition-all duration-300"
          >
            <div className="flex items-start space-x-5">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400/20 via-yellow-500/20 to-amber-700/20 border border-amber-400/50 flex items-center justify-center text-amber-400 shadow-[0_0_25px_rgba(255,215,0,0.25)] group-hover:scale-110 transition-transform duration-300">
                <Smartphone className="w-8 h-8 text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold text-amber-400 tracking-wider uppercase bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/30">
                    CROSS-PLATFORM
                  </span>
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide mb-3 group-hover:text-amber-300 transition-colors">
                  Android & iOS Available
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Seamless cross-platform support for both Android smartphones and iPhones/iPads without root or jailbreak required. Simple plug-and-play setup for all devices.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Feature 3: Trusted Service */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card-gold p-8 rounded-2xl relative overflow-hidden group border border-amber-500/30 hover:border-amber-400 transition-all duration-300"
          >
            <div className="flex items-start space-x-5">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400/20 via-yellow-500/20 to-amber-700/20 border border-amber-400/50 flex items-center justify-center text-amber-400 shadow-[0_0_25px_rgba(255,215,0,0.25)] group-hover:scale-110 transition-transform duration-300">
                <Star className="w-8 h-8 text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold text-amber-400 tracking-wider uppercase bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/30">
                    #1 TRUSTED BRAND
                  </span>
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide mb-3 group-hover:text-amber-300 transition-colors">
                  Trusted Service
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Over 10,000+ satisfied Tamil gamers trust our transparent, verified services with hundreds of daily positive proofs and transparent feedback in our channel.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Feature 4: Fast Support */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card-gold p-8 rounded-2xl relative overflow-hidden group border border-amber-500/30 hover:border-amber-400 transition-all duration-300"
          >
            <div className="flex items-start space-x-5">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400/20 via-yellow-500/20 to-amber-700/20 border border-amber-400/50 flex items-center justify-center text-amber-400 shadow-[0_0_25px_rgba(255,215,0,0.25)] group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-8 h-8 text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold text-amber-400 tracking-wider uppercase bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/30">
                    2 MIN RESPONSE
                  </span>
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide mb-3 group-hover:text-amber-300 transition-colors">
                  Fast Support
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Get responses within 2 minutes on Direct Telegram chat. Dedicated support team fluent in Tamil and English to assist you with installation, setup, and questions.
                </p>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
