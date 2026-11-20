import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, ProjectItem } from '../data';
import { getIcon } from '../utils/icons';

// 3D Tilt Card wrapper for Project Card
const ProjectCard: React.FC<{
  project: ProjectItem;
  onOpenModal: (project: ProjectItem) => void;
}> = ({ project, onOpenModal }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const tiltX = (y - centerY) / 20;
    const tiltY = (centerX - x) / 20;
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpenModal(project)}
      data-cursor="view"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease-out',
      }}
      className="glass-panel rounded-3xl overflow-hidden border border-white/5 hover:border-cyan-400/40 cursor-pointer group flex flex-col justify-between hover:shadow-glow-neon transition-all duration-500"
    >
      {/* Project Image & Overlay */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-[#050510]/40 to-transparent" />

        {/* Category Pill */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold text-white bg-slate-900/80 backdrop-blur-md border border-white/10">
            {project.category}
          </span>
        </div>

        {/* Featured Star */}
        {project.featured && (
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold text-cyan-300 bg-cyan-950/80 backdrop-blur-md border border-cyan-400/30">
            {getIcon('Sparkles', { size: 12 })}
            <span>Featured</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-cyan-300 transition-colors mb-2">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-purple-400 mb-3">{project.subtitle}</p>
          <p className="text-slate-400 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-6">
            {project.shortDescription}
          </p>
        </div>

        <div>
          {/* Key Metrics Badges */}
          <div className="grid grid-cols-2 gap-2 mb-6">
            {project.metrics.slice(0, 2).map((m, idx) => (
              <div
                key={idx}
                className="p-2 rounded-xl bg-white/5 border border-white/5 flex flex-col text-left"
              >
                <span className="text-[10px] text-slate-400 uppercase font-mono">{m.label}</span>
                <span className="text-xs font-bold font-mono text-cyan-300 truncate">{m.value}</span>
              </div>
            ))}
          </div>

          {/* Tools & Arrow Button */}
          <div className="pt-4 border-t border-white/5 flex items-center justify-between">
            <div className="flex flex-wrap gap-1.5 max-w-[75%]">
              {project.tools.slice(0, 2).map((tool, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2 py-0.5 rounded text-[10px] font-mono text-slate-300 bg-white/5 border border-white/5"
                >
                  {tool}
                </span>
              ))}
              {project.tools.length > 2 && (
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-500">
                  +{project.tools.length - 2}
                </span>
              )}
            </div>

            {/* Rotating Arrow Button */}
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-cyan-400 group-hover:text-slate-950 group-hover:border-cyan-300 transition-all duration-300">
              {getIcon('ArrowUpRight', {
                size: 18,
                className: 'group-hover:rotate-45 transition-transform duration-300',
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const categories = [
    'All',
    'AI Agents',
    'Messaging & Social',
    'SaaS & Web',
    'Workflow Automation',
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-12 relative max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-14">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 text-xs font-mono tracking-widest text-purple-400 uppercase mb-3"
        >
          <span className="w-6 h-[1px] bg-purple-500" />
          <span>04 — PORTFOLIO &amp; WORKFLOWS</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight"
        >
          Production-Grade <span className="text-gradient">AI Automations</span>
        </motion.h2>
        <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-2xl">
          Derived directly from 15 industry-grade n8n and LangChain deployments. Click any card to explore full workflow blueprints and logic.
        </p>
      </div>

      {/* Featured Showcase Horizontal Rail */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-mono text-cyan-300 uppercase tracking-widest">
              FEATURED BLUEPRINT SHOWCASE
            </span>
          </div>
          <span className="text-xs font-mono text-slate-500 hidden sm:inline">
            Scroll horizontally to inspect
          </span>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-6 pt-2 scrollbar-none snap-x snap-mandatory">
          {featuredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setActiveModalProject(proj)}
              className="w-[300px] sm:w-[380px] shrink-0 snap-start glass-panel rounded-3xl p-5 border border-purple-500/20 hover:border-cyan-400/50 cursor-pointer group transition-all duration-300 hover:shadow-glow-neon"
            >
              <div className="relative h-44 rounded-2xl overflow-hidden mb-4">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-900/90 text-cyan-300 border border-cyan-400/30">
                  {proj.category}
                </span>
              </div>
              <h4 className="font-display font-bold text-lg text-white group-hover:text-cyan-300 transition-colors line-clamp-1 mb-1">
                {proj.title}
              </h4>
              <p className="text-xs text-slate-400 line-clamp-2 mb-3">
                {proj.shortDescription}
              </p>
              <div className="flex items-center justify-between text-xs font-mono text-purple-400 pt-2 border-t border-white/5">
                <span>Inspect Pipeline</span>
                {getIcon('ChevronRight', { size: 14 })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter Tabs with Layout Animation */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-mono transition-colors ${
                isSelected ? 'text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 shadow-lg shadow-purple-600/30"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenModal={setActiveModalProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalProject(null)}
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-xl"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel-glow bg-slate-950/95 border border-purple-500/30 p-6 sm:p-10 z-10 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                {getIcon('X', { size: 20 })}
              </button>

              {/* Modal Header */}
              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold text-cyan-300 bg-cyan-950/80 border border-cyan-400/30 mb-3">
                  {activeModalProject.category}
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-white mb-1">
                  {activeModalProject.title}
                </h3>
                <p className="text-sm font-mono text-purple-400">{activeModalProject.subtitle}</p>
              </div>

              {/* Modal Image */}
              <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden mb-8 border border-white/10">
                <img
                  src={activeModalProject.image}
                  alt={activeModalProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {activeModalProject.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-2xl glass-panel border border-white/10">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block mb-1">
                      {m.label}
                    </span>
                    <span className="font-mono text-sm sm:text-base font-bold text-cyan-300">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Detailed Description */}
              <div className="mb-8">
                <h4 className="font-display font-bold text-lg text-white mb-2">
                  System Architecture &amp; Overview
                </h4>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {activeModalProject.fullDescription}
                </p>
              </div>

              {/* Workflow Logic Execution String */}
              <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/20 mb-8">
                <span className="text-xs font-mono font-bold text-purple-300 uppercase block mb-1">
                  Execution Flow Pipeline:
                </span>
                <code className="text-xs font-mono text-slate-200 block break-words">
                  {activeModalProject.workflowDetails}
                </code>
              </div>

              {/* Highlights */}
              <div className="mb-8">
                <h4 className="font-display font-bold text-lg text-white mb-3">
                  Core Engineering Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeModalProject.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <span className="text-emerald-400 mt-0.5">{getIcon('Check', { size: 14 })}</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools Used */}
              <div className="mb-8">
                <h4 className="font-display font-bold text-sm text-slate-400 uppercase font-mono mb-3">
                  Technologies &amp; Nodes
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.tools.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-6 border-t border-white/10 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  onClick={() => setActiveModalProject(null)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-bold text-sm text-white shadow-lg shadow-purple-600/30 hover:opacity-95 transition-opacity"
                >
                  Request Similar Automation
                </a>
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="px-6 py-3 rounded-xl glass-panel text-slate-300 hover:text-white text-sm font-semibold transition-colors"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
