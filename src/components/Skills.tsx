import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data';
import { getIcon } from '../utils/icons';

export const Skills: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const allSkillTagsRow1 = [
    'n8n Enterprise', 'Google Gemini 1.5 Flash', 'OpenAI GPT-4o', 'LangChain Agents',
    'WhatsApp WaSenderAPI', 'Meta Graph API', 'Telegram Bot API', 'Whisper STT',
    'Google Sheets API', 'Airtable CRM', 'Apify Scraping', 'RAG Vector Stores'
  ];

  const allSkillTagsRow2 = [
    'React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js',
    'REST Webhooks', 'Docker', 'JSON Manipulation', 'Cron Scheduling',
    'Fallback LLMs', 'Prompt Engineering', 'Bengali NLP Models'
  ];

  const currentCategory = skillCategories[activeCategoryIndex];

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-12 relative max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-14">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 text-xs font-mono tracking-widest text-purple-400 uppercase mb-3"
        >
          <span className="w-6 h-[1px] bg-purple-500" />
          <span>02 — SKILLS &amp; TECHNOLOGIES</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight"
        >
          Specialized Stack for <span className="text-gradient">Intelligent Systems</span>
        </motion.h2>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10">
        {skillCategories.map((cat, idx) => {
          const isActive = activeCategoryIndex === idx;
          return (
            <button
              key={cat.title}
              onClick={() => setActiveCategoryIndex(idx)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-mono transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold shadow-lg shadow-purple-600/30'
                  : 'glass-panel text-slate-400 hover:text-white hover:border-purple-500/40'
              }`}
            >
              {getIcon(cat.icon, { size: 16 })}
              <span>{cat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Skills Detail Grid */}
      <motion.div
        key={currentCategory.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20"
      >
        {currentCategory.skills.map((skill, index) => (
          <div
            key={skill.name}
            className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-cyan-400/30 transition-all duration-300 group hover:shadow-glow-neon"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:text-cyan-300 group-hover:border-cyan-400/40 transition-colors">
                  {getIcon('Sparkles', { size: 18 })}
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-1">{skill.experience}</p>
                </div>
              </div>
              <span className="font-mono text-sm font-extrabold text-gradient">
                {skill.level}%
              </span>
            </div>

            {/* Animated Progress Bar */}
            <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden mt-4">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"
              />
            </div>
          </div>
        ))}
      </motion.div>

      {/* Infinite Two-Row Skill Marquee Moving in Opposite Directions */}
      <div className="relative overflow-hidden py-4 border-t border-white/5">
        <div className="text-center mb-6">
          <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
            COMPLETE ECOSYSTEM OVERVIEW
          </span>
        </div>

        {/* Row 1: Left */}
        <div className="animate-marquee flex items-center gap-4 whitespace-nowrap mb-4">
          {[...allSkillTagsRow1, ...allSkillTagsRow1, ...allSkillTagsRow1].map((tag, i) => (
            <div
              key={i}
              className="px-4 py-2 rounded-xl glass-panel text-xs font-mono text-slate-300 border border-white/5 hover:border-purple-400/40 transition-colors flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>{tag}</span>
            </div>
          ))}
        </div>

        {/* Row 2: Right (Reverse) */}
        <div className="animate-marquee-reverse flex items-center gap-4 whitespace-nowrap">
          {[...allSkillTagsRow2, ...allSkillTagsRow2, ...allSkillTagsRow2].map((tag, i) => (
            <div
              key={i}
              className="px-4 py-2 rounded-xl glass-panel text-xs font-mono text-slate-300 border border-white/5 hover:border-cyan-400/40 transition-colors flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              <span>{tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
