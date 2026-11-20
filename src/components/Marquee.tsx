import React from 'react';
import { marqueeTechList } from '../data';
import { getIcon } from '../utils/icons';

export const Marquee: React.FC = () => {
  const items = [...marqueeTechList, ...marqueeTechList, ...marqueeTechList];

  return (
    <div className="relative w-full py-8 overflow-hidden border-y border-white/5 bg-slate-950/40 backdrop-blur-md">
      {/* Edge Blur Gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-[#050510] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-[#050510] to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {items.map((tech, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 px-5 py-2.5 rounded-full glass-panel border border-white/5 hover:border-purple-500/40 transition-colors group cursor-default"
          >
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 group-hover:scale-125 transition-transform" />
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-wide text-slate-300 group-hover:text-white transition-colors">
              {tech}
            </span>
            {getIcon('Sparkles', { size: 12, className: 'text-purple-400/60 group-hover:text-cyan-400' })}
          </div>
        ))}
      </div>
    </div>
  );
};
