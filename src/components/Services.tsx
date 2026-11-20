import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { services } from '../data';
import { getIcon } from '../utils/icons';

// Spotlight Card component
const SpotlightCard: React.FC<{ service: typeof services[0]; index: number }> = ({ service, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative rounded-3xl p-8 glass-panel border border-white/5 overflow-hidden group hover:shadow-glow-neon transition-all duration-500 flex flex-col justify-between"
      style={{
        background: `radial-gradient(600px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(124, 58, 237, 0.12), transparent 40%), rgba(13, 13, 27, 0.7)`,
      }}
    >
      {/* Spotlight Border Overlay */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(34, 211, 238, 0.4), transparent 40%)`,
        }}
      />

      {/* Top Bar: Number & Icon */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <span className="font-display font-extrabold text-3xl sm:text-4xl text-slate-700 group-hover:text-cyan-400/80 transition-colors">
            {service.number}
          </span>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600/20 to-cyan-500/20 border border-purple-500/30 flex items-center justify-center text-cyan-300 group-hover:scale-110 group-hover:text-white transition-all shadow-lg">
            {getIcon(service.icon, { size: 24 })}
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-3 group-hover:text-cyan-300 transition-colors">
          {service.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          {service.shortDesc}
        </p>

        {/* Features Bullet List */}
        <ul className="space-y-2.5 mb-8">
          {service.features.map((feature, fIdx) => (
            <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
              <span className="text-cyan-400 mt-0.5">{getIcon('Check', { size: 14 })}</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer: Tech Badges & Inquire CTA */}
      <div className="pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {service.technologies.slice(0, 3).map((tech, tIdx) => (
            <span
              key={tIdx}
              className="px-2.5 py-1 rounded-md bg-white/5 text-[11px] font-mono text-slate-400 border border-white/5"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href="#contact"
          className="inline-flex items-center gap-1 text-xs font-mono font-bold text-cyan-300 hover:text-white group/link transition-colors"
        >
          <span>Book Automation</span>
          {getIcon('ArrowUpRight', { size: 14, className: 'group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform' })}
        </a>
      </div>
    </motion.div>
  );
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-12 relative max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 text-xs font-mono tracking-widest text-purple-400 uppercase mb-3"
        >
          <span className="w-6 h-[1px] bg-purple-500" />
          <span>03 — SERVICES &amp; SOLUTIONS</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight max-w-3xl"
        >
          Turn Manual Work Into <span className="text-gradient">24/7 Autonomous Engines</span>
        </motion.h2>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {services.map((service, index) => (
          <SpotlightCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  );
};
