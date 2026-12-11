import React from 'react';
import { motion } from 'framer-motion';
import { useMagnetic } from '../hooks/useMagnetic';
import { getIcon } from '../utils/icons';

export const CtaBanner: React.FC = () => {
  const ctaBtnRef = useMagnetic(0.35);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-12 relative max-w-7xl mx-auto overflow-hidden">
      <div className="relative rounded-3xl p-10 sm:p-16 lg:p-20 glass-panel-glow border border-emerald-500/30 bg-white/85 dark:bg-slate-950/75 overflow-hidden text-center flex flex-col items-center justify-center shadow-2xl">
        {/* Animated Glow Layers */}
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-emerald-500/20 dark:bg-emerald-600/25 blur-[120px] animate-pulse-glow" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-teal-400/20 blur-[120px] animate-pulse-glow" style={{ animationDelay: '2s' }} />

        {/* Status Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-emerald-500/30 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-xs font-mono tracking-widest text-emerald-700 dark:text-emerald-300 uppercase">
            NOW ACCEPTING NEW PROJECTS &amp; CONTRACTS
          </span>
        </motion.div>

        {/* Giant Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-[#0F2419] dark:text-white tracking-tight max-w-4xl leading-tight mb-6"
        >
          Let&apos;s build something <span className="text-gradient">amazing together</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-slate-600 dark:text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mb-10 leading-relaxed font-body"
        >
          Transform manual tasks, delayed customer replies, and complex spreadsheets into seamless, self-governing AI workflows.
        </motion.p>

        {/* Magnetic Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a
            ref={ctaBtnRef as any}
            href="#contact"
            className="relative group inline-flex items-center gap-3 px-9 py-4 rounded-full font-display font-bold text-base text-white overflow-hidden shadow-glow-primary transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 dark:from-emerald-600 dark:via-emerald-500 dark:to-teal-500 rounded-full transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-500 blur-xl opacity-50 group-hover:opacity-85 transition-opacity" />
            <span className="relative z-10 flex items-center gap-2">
              <span>Start Your Automation</span>
              {getIcon('ArrowRight', { size: 18, className: 'transition-transform group-hover:translate-x-1.5' })}
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
