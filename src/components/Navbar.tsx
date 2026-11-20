import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo, navLinks } from '../data';
import { getIcon } from '../utils/icons';
import { useMagnetic } from '../hooks/useMagnetic';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const hireBtnRef = useMagnetic(0.25);

  // Scroll detection for show/hide and active section
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show/hide based on scroll direction
      if (currentScrollY > 100 && currentScrollY > lastScrollY && !mobileMenuOpen) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true); // Scrolling up
      }
      setLastScrollY(currentScrollY);

      // Determine active section
      const sections = ['about', 'skills', 'services', 'projects', 'experience', 'process', 'testimonials', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
      if (currentScrollY < 300) {
        setActiveSection('hero');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, mobileMenuOpen]);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-5 inset-x-0 z-50 flex justify-center px-4 transition-all duration-300 pointer-events-none ${
          isVisible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0'
        }`}
      >
        <nav className="pointer-events-auto flex items-center justify-between gap-2 sm:gap-6 px-4 sm:px-6 py-2.5 rounded-full glass-panel shadow-2xl border border-white/10 dark:border-white/10 backdrop-blur-xl bg-slate-950/70 dark:bg-slate-950/70 text-slate-200">
          {/* Logo / Monogram */}
          <a
            href="#"
            className="flex items-center gap-2.5 font-display font-extrabold text-base tracking-tight group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1.5px] transition-transform duration-300 group-hover:scale-110">
              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-xs font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
                PK
              </div>
            </div>
            <span className="hidden sm:inline font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              Pankaj<span className="text-purple-400">.</span>ai
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-1 text-xs font-medium">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3 py-1.5 rounded-full transition-colors ${
                    isActive ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 rounded-full bg-white/10 border border-purple-500/30"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </div>

          {/* Actions: Theme Toggle + Glowing Hire Me */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              {theme === 'dark' ? getIcon('Sun', { size: 16 }) : getIcon('Moon', { size: 16 })}
            </button>

            {/* Glowing Hire Me Button */}
            <a
              ref={hireBtnRef as any}
              href="#contact"
              className="relative group hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-white overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 rounded-full transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-400 blur-md opacity-50 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Hire Me
              </span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Open Navigation Menu"
            >
              {mobileMenuOpen ? getIcon('X', { size: 20 }) : getIcon('Menu', { size: 20 })}
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-slate-950/95 flex flex-col justify-between p-8 lg:hidden pt-24 overflow-y-auto"
          >
            <div className="flex flex-col gap-4 max-w-md mx-auto w-full">
              <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
                NAVIGATION
              </span>
              <div className="flex flex-col gap-2">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                    className="flex items-baseline justify-between py-2 border-b border-white/5 text-2xl font-display font-bold text-slate-300 hover:text-cyan-300 transition-colors"
                  >
                    <span>{link.name}</span>
                    <span className="font-mono text-xs text-purple-400">{link.number}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Mobile Bottom Contact Info */}
            <div className="max-w-md mx-auto w-full pt-8 border-t border-white/10 mt-6 flex flex-col gap-4">
              <div>
                <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">
                  Direct Inquiries
                </span>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-sm font-mono text-cyan-300 hover:underline block"
                >
                  {personalInfo.email}
                </a>
              </div>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-center font-bold text-white text-sm shadow-lg shadow-purple-500/30"
              >
                Hire Me Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
