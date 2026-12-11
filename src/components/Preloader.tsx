import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../data';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 1800; // ms
    const interval = 20;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step + (Math.random() * 2);
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 800);
          }, 300);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  const nameLetters = personalInfo.name.split('');

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            y: '-100%',
            transition: { 
              duration: 0.9, 
              ease: [0.76, 0, 0.24, 1] 
            } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between p-6 md:p-12 bg-[#F7F9F4] text-[#0F2419] dark:bg-[#050510] dark:text-white overflow-hidden select-none"
        >
          {/* Ambient Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-400/20 dark:bg-emerald-600/20 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-teal-400/15 dark:bg-teal-500/15 rounded-full blur-[120px] pointer-events-none" />

          {/* Top Bar */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
              <span className="text-xs tracking-[0.25em] font-mono text-[#0F2419]/60 dark:text-slate-400 uppercase">
                SYSTEM INITIALIZING
              </span>
            </div>
            <div className="text-xs font-mono text-emerald-700 dark:text-emerald-400 tracking-wider">
              DHAKA / BRAHMANBARIA [BST]
            </div>
          </div>

          {/* Center Title with Letter Reveal */}
          <div className="flex flex-col items-center justify-center my-auto z-10 text-center">
            <div className="overflow-hidden mb-4">
              <div className="flex flex-wrap justify-center text-3xl sm:text-5xl md:text-7xl font-display font-extrabold tracking-tight">
                {nameLetters.map((letter, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.035,
                      ease: [0.215, 0.61, 0.355, 1],
                    }}
                    className={letter === ' ' ? 'mr-3' : 'inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#0F2419] via-[#1B3B2B] to-[#059669] dark:from-white dark:via-slate-200 dark:to-slate-400'}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-xs sm:text-sm font-mono tracking-[0.3em] uppercase text-gradient"
            >
              {personalInfo.profession}
            </motion.p>
          </div>

          {/* Bottom Progress Bar & Counter */}
          <div className="w-full max-w-4xl mx-auto z-10">
            <div className="flex items-end justify-between mb-3 font-mono">
              <span className="text-xs text-[#0F2419]/60 dark:text-slate-500">
                LOADING ASSETS &amp; 3D WORKFLOW ENGINE
              </span>
              <span className="text-3xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-300">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full h-1 bg-emerald-950/10 dark:bg-slate-800/80 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 dark:from-emerald-500 dark:via-teal-400 dark:to-cyan-400"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
