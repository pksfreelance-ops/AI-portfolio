import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { experiences, education } from '../data';
import { getIcon } from '../utils/icons';

export const Experience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-12 relative max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-14">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 text-xs font-mono tracking-widest text-emerald-700 dark:text-emerald-400 uppercase mb-3"
        >
          <span className="w-6 h-[1px] bg-emerald-600 dark:bg-emerald-500" />
          <span>05 — CAREER &amp; EDUCATION</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-[#0F2419] dark:text-white tracking-tight"
        >
          Two Years of <span className="text-gradient">Intensive Innovation</span>
        </motion.h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3 max-w-2xl">
          Crafted within the high-growth Bangladesh tech landscape, scaling AI agents, web apps, and enterprise automation pipelines.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-center sm:justify-start gap-3 mb-14">
        <button
          onClick={() => setActiveTab('experience')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-mono transition-all duration-300 ${
            activeTab === 'experience'
              ? 'bg-gradient-to-r from-emerald-700 to-teal-600 dark:from-emerald-600 dark:to-teal-500 text-white font-bold shadow-lg shadow-emerald-600/25'
              : 'glass-panel text-slate-600 dark:text-slate-400 hover:text-[#0F2419] dark:hover:text-white'
          }`}
        >
          {getIcon('Briefcase', { size: 16 })}
          <span>Work Experience</span>
        </button>

        <button
          onClick={() => setActiveTab('education')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-mono transition-all duration-300 ${
            activeTab === 'education'
              ? 'bg-gradient-to-r from-emerald-700 to-teal-600 dark:from-emerald-600 dark:to-teal-500 text-white font-bold shadow-lg shadow-emerald-600/25'
              : 'glass-panel text-slate-600 dark:text-slate-400 hover:text-[#0F2419] dark:hover:text-white'
          }`}
        >
          {getIcon('GraduationCap', { size: 16 })}
          <span>Education &amp; Credentials</span>
        </button>
      </div>

      {/* Timeline Container */}
      <div className="relative">
        {/* Glowing Center Vertical Line (Desktop: center, Mobile: left) */}
        <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 bg-emerald-900/15 dark:bg-slate-800">
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="w-full bg-gradient-to-b from-emerald-600 via-emerald-400 to-teal-600 shadow-[0_0_12px_rgba(16,185,129,0.6)]"
          />
        </div>

        {/* Timeline Items */}
        <div className="space-y-12">
          {activeTab === 'experience'
            ? experiences.map((exp, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`relative flex flex-col md:flex-row items-start ${
                      isEven ? 'md:flex-row-reverse' : ''
                    } gap-8`}
                  >
                    {/* Pulsing Node */}
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 z-10">
                      <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-[#F7F9F4] dark:bg-slate-950 border-2 border-emerald-600 dark:border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping opacity-75" />
                        <span className="w-2 h-2 rounded-full bg-emerald-700 dark:bg-emerald-400 absolute" />
                      </div>
                    </div>

                    {/* Content Card (Half width on desktop, full with padding on mobile) */}
                    <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-emerald-900/10 dark:border-white/5 hover:border-emerald-500/40 transition-all duration-300 hover:shadow-glow-neon">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full bg-emerald-500/10 dark:bg-emerald-950/60 border border-emerald-500/30">
                            {exp.period}
                          </span>
                          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{exp.location}</span>
                        </div>

                        <h3 className="font-display font-bold text-xl text-[#0F2419] dark:text-white mb-1">
                          {exp.role}
                        </h3>
                        <p className="text-xs font-mono text-emerald-700 dark:text-emerald-400 mb-4">{exp.company}</p>

                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                          {exp.description}
                        </p>

                        {/* Achievements */}
                        <ul className="space-y-2 mb-6">
                          {exp.achievements.map((ach, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                              <span className="text-emerald-600 dark:text-emerald-400 mt-0.5">{getIcon('Check', { size: 12 })}</span>
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tech Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-emerald-900/10 dark:border-white/5">
                          {exp.technologies.map((t, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded text-[10px] font-mono text-emerald-800 dark:text-slate-400 bg-emerald-500/10 dark:bg-white/5"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            : education.map((edu, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`relative flex flex-col md:flex-row items-start ${
                      isEven ? 'md:flex-row-reverse' : ''
                    } gap-8`}
                  >
                    {/* Node */}
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 z-10">
                      <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-[#F7F9F4] dark:bg-slate-950 border-2 border-teal-600 dark:border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                        <span className="w-2 h-2 rounded-full bg-teal-600 dark:bg-emerald-400" />
                      </div>
                    </div>

                    <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-emerald-900/10 dark:border-white/5 hover:border-emerald-500/40 transition-all duration-300 hover:shadow-glow-neon">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full bg-emerald-500/10 dark:bg-emerald-950/60 border border-emerald-500/30">
                            {edu.period}
                          </span>
                          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{edu.location}</span>
                        </div>

                        <h3 className="font-display font-bold text-xl text-[#0F2419] dark:text-white mb-1">
                          {edu.degree}
                        </h3>
                        <p className="text-xs font-mono text-emerald-700 dark:text-emerald-300 mb-2">{edu.institution}</p>
                        {edu.grade && (
                          <div className="inline-block text-[11px] font-mono text-emerald-800 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30 mb-3">
                            {edu.grade}
                          </div>
                        )}
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {edu.details}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
        </div>
      </div>
    </section>
  );
};
