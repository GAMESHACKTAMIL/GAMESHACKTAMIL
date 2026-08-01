import React from 'react';
import { ShieldCheck, CheckCircle, Zap } from 'lucide-react';
import { RECENT_ACTIVITIES } from '../data/content';

export const LiveActivityTicker: React.FC = () => {
  return (
    <div className="w-full bg-zinc-950 border-y border-amber-500/20 py-3 overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-4 flex items-center space-x-4">
        
        {/* Ticker Label */}
        <div className="flex-shrink-0 flex items-center space-x-2 px-3 py-1 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-black uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>LIVE VERIFIED ACTIVITY</span>
        </div>

        {/* Ticker Items Roll */}
        <div className="flex-1 overflow-x-auto no-scrollbar flex items-center space-x-6 whitespace-nowrap text-xs text-zinc-300">
          {RECENT_ACTIVITIES.map((act) => (
            <div key={act.id} className="flex items-center space-x-2 bg-zinc-900/80 px-3 py-1 rounded-lg border border-zinc-800 flex-shrink-0">
              <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold flex items-center justify-center border border-amber-500/40">
                {act.avatar}
              </div>
              <span className="font-bold text-white">{act.name}</span>
              <span className="text-zinc-500">({act.location})</span>
              <span className="text-amber-300">{act.action}</span>
              <span className="text-[10px] text-zinc-500">• {act.timeAgo}</span>
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 ml-1" />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
