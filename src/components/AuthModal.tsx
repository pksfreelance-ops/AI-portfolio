import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { getIcon } from '../utils/icons';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    authModalInitialTab,
    closeAuthModal,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    isConfigured,
  } = useAuth();

  const [tab, setTab] = useState<'login' | 'signup'>(authModalInitialTab);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (isAuthModalOpen) {
      setTab(authModalInitialTab);
      setErrorMsg('');
      setSuccessMsg('');
    }
  }, [isAuthModalOpen, authModalInitialTab]);

  useEffect(() => {
    if (!isAuthModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAuthModalOpen, closeAuthModal]);

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    setSubmitting(true);
    const res = await signInWithGoogle();
    if (res.error) {
      setErrorMsg(res.error);
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email.trim() || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    if (tab === 'signup' && password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    setSubmitting(true);

    if (tab === 'login') {
      const res = await signInWithEmail(email, password);
      if (res.error) {
        setErrorMsg(res.error);
      }
    } else {
      const res = await signUpWithEmail(fullName || email.split('@')[0], email, password);
      if (res.error) {
        setErrorMsg(res.error);
      } else if (res.requiresEmailVerification) {
        setSuccessMsg(
          'Account created! Please check your email inbox to confirm your address, then log in to start your 5 free AI demo messages.'
        );
      }
    }

    setSubmitting(false);
  };

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAuthModal}
            className="fixed inset-0 bg-[#0F2419]/50 dark:bg-slate-950/85 backdrop-blur-xl"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 24 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="relative w-full max-w-md rounded-3xl bg-white/95 dark:bg-slate-950/95 border border-emerald-600/25 dark:border-emerald-500/35 p-6 sm:p-8 z-10 shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeAuthModal}
              aria-label="Close authentication modal"
              className="absolute top-5 right-5 p-2 rounded-full bg-emerald-950/5 hover:bg-emerald-950/10 dark:bg-white/5 dark:hover:bg-white/15 text-[#0F2419] dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer"
            >
              {getIcon('X', { size: 18 })}
            </button>

            {/* Header */}
            <div className="mb-6 pr-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-950/70 border border-emerald-600/25 dark:border-emerald-400/30 text-[11px] font-mono text-emerald-800 dark:text-emerald-300 mb-3">
                {getIcon('Sparkles', { size: 12 })}
                <span>AI DEMO PORTAL ACCESS</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl text-[#0F2419] dark:text-white">
                {tab === 'login' ? 'Sign In to Test AI Projects' : 'Create Simple Account'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                লগইন করে ফ্রি <span className="text-emerald-700 dark:text-emerald-300 font-semibold">৫টি এসএমএস (5 Messages)</span> দিয়ে লাইভ এআই চ্যাটবট টেস্ট করুন।
              </p>
            </div>

            {!isConfigured && (
              <div className="mb-5 p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-500/40 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
                {getIcon('AlertCircle', { size: 16, className: 'shrink-0 mt-0.5 text-amber-600 dark:text-amber-400' })}
                <span>
                  Supabase environment keys are not configured yet (`VITE_SUPABASE_URL` &amp; `VITE_SUPABASE_ANON_KEY`). Connect your Supabase project to activate live login.
                </span>
              </div>
            )}

            {/* Gmail OAuth Button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={submitting || !isConfigured}
              className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-emerald-50/70 dark:hover:bg-slate-100 text-slate-900 border border-emerald-900/15 dark:border-transparent font-semibold text-sm flex items-center justify-center gap-3 shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              {getIcon('Google', { size: 18 })}
              <span>Continue with Gmail (Google)</span>
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-[1px] bg-emerald-900/10 dark:bg-white/10" />
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase">OR WITH EMAIL</span>
              <div className="flex-1 h-[1px] bg-emerald-900/10 dark:bg-white/10" />
            </div>

            {/* Login / Sign Up Switcher */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F4F7F0] dark:bg-white/5 border border-emerald-900/10 dark:border-white/10 mb-5">
              <button
                type="button"
                onClick={() => {
                  setTab('login');
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className={`py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  tab === 'login'
                    ? 'bg-gradient-to-r from-emerald-700 to-teal-600 text-white shadow'
                    : 'text-slate-600 hover:text-[#0F2419] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('signup');
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className={`py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  tab === 'signup'
                    ? 'bg-gradient-to-r from-emerald-700 to-teal-600 text-white shadow'
                    : 'text-slate-600 hover:text-[#0F2419] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Feedback Alerts */}
            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-500/40 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
                {getIcon('AlertCircle', { size: 15, className: 'shrink-0 mt-0.5 text-rose-600 dark:text-rose-400' })}
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-2">
                {getIcon('CheckCircle2', { size: 15, className: 'shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400' })}
                <span>{successMsg}</span>
              </div>
            )}

            {/* Simple Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {tab === 'signup' && (
                <div>
                  <label className="block text-[11px] font-mono text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rahim Uddin"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900/70 border border-emerald-900/15 dark:border-white/10 text-[#0F2419] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-emerald-600 dark:focus:border-emerald-400"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-mono text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@gmail.com"
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900/70 border border-emerald-900/15 dark:border-white/10 text-[#0F2419] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-emerald-600 dark:focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                  Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={tab === 'signup' ? 'Minimum 6 characters' : 'Enter password'}
                    className="w-full px-4 py-3 pr-11 rounded-xl bg-white dark:bg-slate-900/70 border border-emerald-900/15 dark:border-white/10 text-[#0F2419] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-emerald-600 dark:focus:border-emerald-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#0F2419] dark:text-slate-400 dark:hover:text-white p-1 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? getIcon('EyeOff', { size: 16 }) : getIcon('Eye', { size: 16 })}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || !isConfigured}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 font-display font-bold text-sm text-white shadow-lg shadow-emerald-700/25 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    {getIcon('LogIn', { size: 16 })}
                    <span>{tab === 'login' ? 'Sign In & Start Demo' : 'Create Free Account'}</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
