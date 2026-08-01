import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ZoomIn,
  ZoomOut,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Eye,
  Crown,
  ShieldCheck,
  CreditCard,
  MessageSquare,
} from 'lucide-react';
import { getProofs, ProofItem, ProofCategory } from '../lib/settings';

interface PaymentProofsProps {
  onPlayClickSound?: () => void;
}

export const PaymentProofs: React.FC<PaymentProofsProps> = ({ onPlayClickSound }) => {
  const [proofs, setProofs] = useState<ProofItem[]>(getProofs());
  const [activeCategory, setActiveCategory] = useState<'all' | ProofCategory>('all');
  
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);

  useEffect(() => {
    const handleProofsUpdate = () => {
      setProofs(getProofs());
    };
    window.addEventListener('gameshack_proofs_updated', handleProofsUpdate);
    return () => {
      window.removeEventListener('gameshack_proofs_updated', handleProofsUpdate);
    };
  }, []);

  // Filter proofs by active tab
  const filteredProofs = activeCategory === 'all'
    ? proofs
    : proofs.filter((p) => p.category === activeCategory);

  const activeProofsWithSrc = filteredProofs.filter((p) => Boolean(p.src));

  const handleOpenLightbox = (index: number) => {
    if (onPlayClickSound) onPlayClickSound();
    setSelectedImageIndex(index);
    setZoomScale(1);
  };

  const handleCloseLightbox = () => {
    if (onPlayClickSound) onPlayClickSound();
    setSelectedImageIndex(null);
    setZoomScale(1);
  };

  const handleNext = () => {
    if (selectedImageIndex !== null && activeProofsWithSrc.length > 0) {
      if (onPlayClickSound) onPlayClickSound();
      setSelectedImageIndex((selectedImageIndex + 1) % activeProofsWithSrc.length);
      setZoomScale(1);
    }
  };

  const handlePrev = () => {
    if (selectedImageIndex !== null && activeProofsWithSrc.length > 0) {
      if (onPlayClickSound) onPlayClickSound();
      setSelectedImageIndex(
        (selectedImageIndex - 1 + activeProofsWithSrc.length) % activeProofsWithSrc.length
      );
      setZoomScale(1);
    }
  };

  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => Math.max(prev - 0.5, 1));
  };

  return (
    <section id="proofs" className="py-20 px-4 relative overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black">
      
      {/* Background Gold Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4"
          >
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>100% Verified Community Proofs</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black tracking-tight text-gold-gradient uppercase mb-3"
          >
            VERIFIED PROOFS GALLERY
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto mb-8"
          >
            Real Conqueror Ranks, Verified Payment Receipts, and Genuine Customer Reviews
          </motion.p>

          {/* Public Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            
            <button
              onClick={() => {
                if (onPlayClickSound) onPlayClickSound();
                setActiveCategory('all');
              }}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeCategory === 'all'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                  : 'bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800'
              }`}
            >
              <Crown className="w-4 h-4" />
              <span>ALL PROOFS ({proofs.length})</span>
            </button>

            <button
              onClick={() => {
                if (onPlayClickSound) onPlayClickSound();
                setActiveCategory('conqueror');
              }}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeCategory === 'conqueror'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                  : 'bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800'
              }`}
            >
              <Crown className="w-4 h-4" />
              <span>CONQUEROR PROOFS ({proofs.filter((p) => p.category === 'conqueror').length})</span>
            </button>

            <button
              onClick={() => {
                if (onPlayClickSound) onPlayClickSound();
                setActiveCategory('payment');
              }}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeCategory === 'payment'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                  : 'bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>PAYMENT PROOFS ({proofs.filter((p) => p.category === 'payment').length})</span>
            </button>

            <button
              onClick={() => {
                if (onPlayClickSound) onPlayClickSound();
                setActiveCategory('feedback');
              }}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeCategory === 'feedback'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                  : 'bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>CUSTOMER FEEDBACK ({proofs.filter((p) => p.category === 'feedback').length})</span>
            </button>

          </div>
        </div>

        {/* Responsive Public Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {filteredProofs.map((proof, idx) => {
            const hasImage = Boolean(proof.src);
            const activeIndex = activeProofsWithSrc.findIndex((p) => p.id === proof.id);

            return (
              <motion.div
                key={proof.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className={`group relative rounded-2xl p-[1.5px] transition-all duration-500 ${
                  hasImage
                    ? 'bg-gradient-to-b from-amber-400/40 via-yellow-500/20 to-amber-700/40 hover:from-amber-300 hover:via-yellow-400 hover:to-amber-500 shadow-[0_0_20px_rgba(218,165,32,0.15)] hover:shadow-[0_0_35px_rgba(255,215,0,0.45)] hover:-translate-y-1.5'
                    : 'bg-zinc-900/60 border border-zinc-800'
                }`}
              >
                <div className="w-full h-full bg-zinc-950 rounded-[14px] overflow-hidden flex flex-col relative">
                  
                  {hasImage ? (
                    /* Original Screenshot Image - Click to Zoom */
                    <div
                      onClick={() => {
                        if (activeIndex !== -1) handleOpenLightbox(activeIndex);
                      }}
                      className="relative aspect-[9/16] w-full overflow-hidden bg-black flex items-center justify-center p-1 cursor-pointer"
                    >
                      <img
                        src={proof.src}
                        alt={proof.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
                      />

                      {/* Verified Tag Badge */}
                      <div className="absolute top-2 left-2 flex items-center space-x-1 px-2 py-0.5 rounded-full bg-black/80 border border-amber-400/40 text-[9px] font-semibold text-amber-300 backdrop-blur-md">
                        <CheckCircle2 className="w-3 h-3 text-amber-400" />
                        <span>{proof.tag}</span>
                      </div>

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 p-[1px] shadow-lg shadow-amber-500/40">
                          <div className="w-full h-full bg-black/90 rounded-full flex items-center justify-center text-amber-300">
                            <Eye className="w-5 h-5 animate-pulse" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Clean Placeholder slot for public */
                    <div className="relative aspect-[9/16] w-full flex flex-col items-center justify-center p-4 bg-zinc-950/80">
                      <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3">
                        <Crown className="w-5 h-5 text-amber-400" />
                      </div>
                      <p className="text-[11px] font-semibold text-zinc-400 text-center leading-tight mb-1">
                        {proof.title}
                      </p>
                      <p className="text-[9px] text-amber-400/80 uppercase font-mono text-center">
                        VERIFIED ENTRY
                      </p>
                    </div>
                  )}

                  {/* Title Bar */}
                  <div className="p-2 bg-zinc-900/90 border-t border-zinc-800/80 text-center flex items-center justify-between">
                    <p className="text-[11px] font-semibold text-zinc-300 truncate text-center w-full">
                      {proof.title}
                    </p>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Fullscreen Modal */}
      <AnimatePresence>
        {selectedImageIndex !== null && activeProofsWithSrc[selectedImageIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8"
            onClick={handleCloseLightbox}
          >
            {/* Control Bar Top */}
            <div
              className="absolute top-4 right-4 z-50 flex items-center space-x-3 bg-zinc-900/80 border border-amber-500/30 px-4 py-2 rounded-full backdrop-blur-md"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleZoomIn}
                title="Zoom In"
                className="p-2 text-zinc-300 hover:text-amber-400 transition-colors"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
              <button
                onClick={handleZoomOut}
                title="Zoom Out"
                className="p-2 text-zinc-300 hover:text-amber-400 transition-colors"
              >
                <ZoomOut className="w-5 h-5" />
              </button>
              <span className="text-xs text-amber-400 font-mono">
                {selectedImageIndex + 1} / {activeProofsWithSrc.length}
              </span>

              <button
                onClick={handleCloseLightbox}
                title="Close"
                className="p-2 text-zinc-300 hover:text-red-400 transition-colors border-l border-zinc-700 pl-3"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Left Arrow */}
            {activeProofsWithSrc.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-4 z-50 p-3 rounded-full bg-zinc-900/80 border border-amber-500/40 text-amber-400 hover:bg-amber-500 hover:text-black transition-all shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Right Arrow */}
            {activeProofsWithSrc.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 z-50 p-3 rounded-full bg-zinc-900/80 border border-amber-500/40 text-amber-400 hover:bg-amber-500 hover:text-black transition-all shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            {/* Image Container - Uncropped Pixel-for-Pixel Display */}
            <div
              className="relative max-w-full max-h-[85vh] overflow-auto flex items-center justify-center transition-all duration-300 rounded-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={activeProofsWithSrc[selectedImageIndex].id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: zoomScale, opacity: 1 }}
                transition={{ type: 'spring', damping: 25 }}
                src={activeProofsWithSrc[selectedImageIndex].src}
                alt={activeProofsWithSrc[selectedImageIndex].title}
                referrerPolicy="no-referrer"
                className="max-h-[80vh] w-auto object-contain rounded-xl border-2 border-amber-400/80 shadow-[0_0_50px_rgba(255,215,0,0.4)]"
              />
            </div>

            {/* Caption */}
            <div
              className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 bg-zinc-900/90 border border-amber-500/40 px-6 py-2.5 rounded-full backdrop-blur-md text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-sm font-bold text-amber-300">
                {activeProofsWithSrc[selectedImageIndex].title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
