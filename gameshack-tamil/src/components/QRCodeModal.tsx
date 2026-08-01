import React, { useState, useEffect } from 'react';
import { X, QrCode, Send, MessageSquare } from 'lucide-react';
import { getSiteSettings, SiteSettings } from '../lib/settings';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({ isOpen, onClose }) => {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(getSiteSettings());

  useEffect(() => {
    const handleSettingsUpdate = () => setSiteSettings(getSiteSettings());
    window.addEventListener('gameshack_settings_updated', handleSettingsUpdate);
    return () => window.removeEventListener('gameshack_settings_updated', handleSettingsUpdate);
  }, []);

  if (!isOpen) return null;

  const channelQR = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(siteSettings.telegramChannelUrl)}&color=ffd700&bgcolor=000000`;
  const contactQR = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(siteSettings.telegramContactUrl)}&color=ffd700&bgcolor=000000`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-zinc-950 border-2 border-amber-500/50 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(255,215,0,0.3)]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
            <QrCode className="w-3.5 h-3.5 text-amber-400" />
            <span>SCAN WITH MOBILE CAMERA</span>
          </div>
          <h3 className="text-2xl font-black text-white uppercase tracking-tight">
            {siteSettings.siteTitle} <span className="text-gold-gradient">QR CODES</span>
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Scan below to open directly in Telegram on your phone.
          </p>
        </div>

        {/* QR Code Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* QR 1: Channel or Custom Uploaded QR */}
          <div className="glass-card-gold p-5 rounded-2xl border border-amber-500/30 text-center flex flex-col items-center">
            <div className="p-3 bg-black rounded-xl border-2 border-amber-400/80 shadow-inner mb-4">
              <img
                src={siteSettings.customQrCodeUrl || channelQR}
                alt="Telegram Channel QR Code"
                referrerPolicy="no-referrer"
                className="w-40 h-40 object-contain rounded-lg"
              />
            </div>
            <h4 className="text-sm font-black text-white uppercase mb-1">JOIN TELEGRAM CHANNEL</h4>
            <p className="text-[11px] text-zinc-400 mb-4">Scan or click to join official channel</p>
            <a
              href={siteSettings.telegramChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-xl bg-amber-500 text-black font-extrabold text-xs uppercase flex items-center justify-center space-x-2"
            >
              <Send className="w-3.5 h-3.5 fill-black" />
              <span>Open Link</span>
            </a>
          </div>

          {/* QR 2: Contact */}
          <div className="glass-card-gold p-5 rounded-2xl border border-amber-500/30 text-center flex flex-col items-center">
            <div className="p-3 bg-black rounded-xl border-2 border-amber-400/80 shadow-inner mb-4">
              <img
                src={contactQR}
                alt="Direct Telegram Admin Contact QR Code"
                referrerPolicy="no-referrer"
                className="w-40 h-40 object-contain rounded-lg"
              />
            </div>
            <h4 className="text-sm font-black text-white uppercase mb-1">DIRECT TELEGRAM CONTACT</h4>
            <p className="text-[11px] text-zinc-400 mb-4">Direct Admin Chat ({siteSettings.telegramContactHandle})</p>
            <a
              href={siteSettings.telegramContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-xl border border-amber-400 text-amber-300 font-extrabold text-xs uppercase flex items-center justify-center space-x-2"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-amber-300" />
              <span>Open Link</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};
