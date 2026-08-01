import React, { useState, useEffect } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import { getSiteSettings, SiteSettings } from '../lib/settings';

interface StickyMobileCTAProps {
  onPlayClickSound?: () => void;
}

export const StickyMobileCTA: React.FC<StickyMobileCTAProps> = ({ onPlayClickSound }) => {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(getSiteSettings());

  useEffect(() => {
    const handleSettingsUpdate = () => setSiteSettings(getSiteSettings());
    window.addEventListener('gameshack_settings_updated', handleSettingsUpdate);
    return () => window.removeEventListener('gameshack_settings_updated', handleSettingsUpdate);
  }, []);

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 p-3 bg-black/95 backdrop-blur-2xl border-t border-amber-500/40 shadow-[0_-10px_30px_rgba(0,0,0,0.9)]">
      <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
        <a
          href={siteSettings.telegramChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onPlayClickSound}
          className="btn-gold-glow py-3 px-3 rounded-xl text-black font-extrabold text-[11px] uppercase tracking-wider flex items-center justify-center space-x-1.5 shadow-lg active:scale-95"
        >
          <Send className="w-3.5 h-3.5 fill-black" />
          <span className="truncate">JOIN CHANNEL</span>
        </a>

        <a
          href={siteSettings.telegramContactUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onPlayClickSound}
          className="py-3 px-3 rounded-xl border-2 border-amber-400 bg-zinc-950 text-amber-300 font-extrabold text-[11px] uppercase tracking-wider flex items-center justify-center space-x-1.5 shadow-lg active:scale-95"
        >
          <MessageSquare className="w-3.5 h-3.5 fill-amber-300" />
          <span className="truncate">DIRECT ADMIN</span>
        </a>
      </div>
    </div>
  );
};
