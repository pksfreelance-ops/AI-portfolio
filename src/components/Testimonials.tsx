import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../data';
import { getIcon } from '../utils/icons';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = testimonials[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-12 relative max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 text-xs font-mono tracking-widest text-emerald-700 dark:text-emerald-400 uppercase mb-3"
        >
          <span className="w-6 h-[1px] bg-emerald-600 dark:bg-emerald-500" />
          <span>07 — CLIENT PRAISE</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-[#0F2419] dark:text-white tracking-tight"
        >
          Real Results in the <span className="text-gradient">Bangladesh Ecosystem</span>
        </motion.h2>
      </div>

      {/* Carousel Container */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative max-w-4xl mx-auto"
      >
        <div className="glass-panel-glow rounded-3xl p-8 sm:p-14 border border-emerald-500/25 bg-white/85 dark:bg-slate-950/80 shadow-2xl relative overflow-hidden min-h-[380px] flex flex-col justify-between">
          {/* Big Background Quote Icon */}
          <div className="absolute top-6 right-8 text-emerald-600/10 pointer-events-none select-none">
            <span className="font-serif text-9xl leading-none">&ldquo;</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 flex flex-col justify-between h-full"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1.5 mb-6">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <span key={i} className="text-amber-500 dark:text-amber-400">
                    {getIcon('Star', { size: 18, fill: '#FBBF24' })}
                  </span>
                ))}
                <span className="text-xs font-mono text-slate-600 dark:text-slate-400 ml-2">5.0 / 5.0 Rating</span>
              </div>

              {/* Quote Text */}
              <blockquote className="font-display text-lg sm:text-2xl text-[#0F2419] dark:text-slate-100 font-medium leading-relaxed mb-8">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              {/* Client Info & Project Pill */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-emerald-900/10 dark:border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden p-0.5 bg-gradient-to-tr from-emerald-600 to-teal-400 shrink-0">
                    <img
                      src={current.avatar}
                      alt={current.clientName}
                      className="w-full h-full object-cover rounded-[14px]"
                    />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-[#0F2419] dark:text-white">
                      {current.clientName}
                    </h4>
                    <p className="text-xs font-mono text-emerald-700 dark:text-emerald-300">
                      {current.clientRole} — {current.company}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">{current.location}</p>
                  </div>
                </div>

                <div className="self-start sm:self-center">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-mono text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 dark:bg-emerald-950/60 border border-emerald-500/30">
                    {current.projectWorkedOn}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Navigation Controls */}
        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'w-8 bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-500 dark:to-teal-400'
                    : 'w-2 bg-emerald-900/20 dark:bg-slate-700 hover:bg-emerald-700/40 dark:hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="p-3 rounded-full glass-panel text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-white hover:border-emerald-500/40 transition-colors"
            >
              {getIcon('ChevronRight', { size: 18, className: 'rotate-180' })}
            </button>
            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="p-3 rounded-full glass-panel text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-white hover:border-emerald-500/40 transition-colors"
            >
              {getIcon('ChevronRight', { size: 18 })}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
