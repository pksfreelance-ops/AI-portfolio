import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo, navLinks } from '../data';
import { getIcon } from '../utils/icons';
import { useMagnetic } from '../hooks/useMagnetic';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountDropdownRef = useRef<HTMLDivElement>(null);
  const hireBtnRef = useMagnetic(0.25);

  const { user, profile, usage, isAdmin, openAuthModal, openAdminModal, signOut } = useAuth();

  // Scroll detection for show/hide and active section
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 100 && currentScrollY > lastScrollY && !mobileMenuOpen) {
        setIsVisible(false);
        setAccountMenuOpen(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);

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

  // Close account dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (accountDropdownRef.current && !accountDropdownRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const displayName = profile?.full_name || user?.email?.split('@')[0] || 'Account';
  const remainingLabel = isAdmin ? '∞' : `${usage?.remaining ?? 5}/5`;

  return (
    <>
      <header
        className={`fixed top-5 inset-x-0 z-50 flex justify-center px-4 transition-all duration-300 pointer-events-none ${
          isVisible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0'
        }`}
      >
        <nav className="pointer-events-auto flex items-center justify-between gap-2 sm:gap-5 px-4 sm:px-6 py-2.5 rounded-full glass-panel shadow-2xl border border-white/10 dark:border-white/10 backdrop-blur-xl bg-slate-950/75 dark:bg-slate-950/75 text-slate-200">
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
                  className={`relative px-2.5 py-1.5 rounded-full transition-colors ${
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

          {/* Actions: Theme Toggle + Auth/Account + Glowing Hire Me */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? getIcon('Sun', { size: 16 }) : getIcon('Moon', { size: 16 })}
            </button>

            {/* Auth / Account Pill */}
            {user ? (
              <div className="relative" ref={accountDropdownRef}>
                <button
                  onClick={() => setAccountMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-cyan-400/30 transition-colors cursor-pointer"
                >
                  {profile?.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={displayName}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center text-[10px] font-bold text-white uppercase">
                      {displayName.slice(0, 2)}
                    </div>
                  )}
                  <span className="hidden md:inline text-xs font-mono font-semibold text-white max-w-[90px] truncate">
                    {displayName}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                    {isAdmin ? 'ADMIN' : remainingLabel}
                  </span>
                </button>

                <AnimatePresence>
                  {accountMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.96 }}
                      className="absolute right-0 mt-3 w-64 rounded-2xl glass-panel-glow bg-slate-950/95 border border-purple-500/35 p-4 shadow-2xl z-50"
                    >
                      <div className="pb-3 mb-3 border-b border-white/10">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-sm text-white truncate">
                            {displayName}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30 uppercase">
                            {isAdmin ? 'Admin' : 'Tester'}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                          {user.email}
                        </p>
                        <p className="text-[11px] font-mono text-cyan-300 mt-2">
                          {isAdmin
                            ? 'Demo Quota: Unlimited (Admin)'
                            : `Remaining Demo: ${usage?.remaining ?? 5} / ${usage?.maxMessages ?? 5} SMS`}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        {isAdmin && (
                          <button
                            onClick={() => {
                              setAccountMenuOpen(false);
                              openAdminModal();
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-400/30 text-xs font-mono font-bold text-purple-200 flex items-center gap-2 cursor-pointer"
                          >
                            {getIcon('ShieldCheck', { size: 14 })}
                            <span>Admin Dashboard</span>
                          </button>
                        )}
                        <a
                          href="#projects"
                          onClick={() => setAccountMenuOpen(false)}
                          className="w-full px-3 py-2 rounded-xl hover:bg-white/5 text-xs font-mono text-slate-300 hover:text-white flex items-center gap-2"
                        >
                          {getIcon('Bot', { size: 14 })}
                          <span>Test AI Demos</span>
                        </a>
                        <button
                          onClick={() => {
                            setAccountMenuOpen(false);
                            signOut();
                          }}
                          className="w-full px-3 py-2 rounded-xl hover:bg-rose-500/15 text-xs font-mono text-rose-300 flex items-center gap-2 cursor-pointer"
                        >
                          {getIcon('LogOut', { size: 14 })}
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold text-cyan-300 hover:text-white bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 transition-all cursor-pointer"
              >
                {getIcon('LogIn', { size: 13 })}
                <span>Demo Login</span>
              </button>
            )}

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
              className="lg:hidden p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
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

            {/* Mobile Bottom Auth & Contact Info */}
            <div className="max-w-md mx-auto w-full pt-8 border-t border-white/10 mt-6 flex flex-col gap-3">
              {user ? (
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-white">{displayName}</p>
                    <p className="text-[11px] font-mono text-cyan-300">
                      {isAdmin ? 'Admin • Unlimited' : `Demo Left: ${remainingLabel} SMS`}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {isAdmin && (
                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          openAdminModal();
                        }}
                        className="px-3 py-1.5 rounded-lg bg-purple-600/30 text-xs font-mono text-purple-200"
                      >
                        Admin
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        signOut();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-rose-600/20 text-xs font-mono text-rose-300"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal('login');
                  }}
                  className="w-full py-3 rounded-xl glass-panel border border-cyan-400/30 text-center font-mono font-bold text-cyan-300 text-sm"
                >
                  Login with Gmail / Create Demo Account
                </button>
              )}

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
