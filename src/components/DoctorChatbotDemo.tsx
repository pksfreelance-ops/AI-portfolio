import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { personalInfo } from '../data';
import { type DemoChatMessage } from '../lib/supabase';
import { getIcon } from '../utils/icons';

const INITIAL_GREETING: DemoChatMessage = {
  id: 'initial-greeting',
  role: 'assistant',
  content:
    'হ্যালো! আমি আপনার এআই ডাক্তার চ্যাটবট। আপনার স্বাস্থ্য সংক্রান্ত কোনো প্রশ্ন বা সমস্যা আছে কি? (বাংলা, Banglish বা English—যেকোনো ভাষায় লিখতে পারেন)',
};

const QUICK_PROMPTS = [
  'আমার পেটে ব্যথা, আমি ভালো নাই রে ভাই। কী করব?',
  '২ দিন ধরে হালকা জ্বর আর মাথা ব্যথা করছে।',
  'গ্যাস্ট্রিকের জন্য ঘরোয়া প্রাথমিক পরামর্শ কী?',
];

export const DoctorChatbotDemo: React.FC = () => {
  const {
    user,
    session,
    usage,
    setUsage,
    isAdmin,
    activeDemoProject,
    closeDemoModal,
    openAuthModal,
    signInWithGoogle,
    isConfigured,
  } = useAuth();

  const [messages, setMessages] = useState<DemoChatMessage[]>([INITIAL_GREETING]);
  const [input, setInput] = useState('');
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorBanner, setErrorBanner] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const projectId = activeDemoProject?.id || 'doctor-ai-chatbot';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, sending]);

  useEffect(() => {
    if (!activeDemoProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDemoModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDemoProject, closeDemoModal]);

  // Fetch conversation history & live remaining quota when opened by logged-in user
  useEffect(() => {
    if (!activeDemoProject || !session?.access_token) {
      setMessages([INITIAL_GREETING]);
      setErrorBanner('');
      return;
    }

    let cancelled = false;
    setLoadingHistory(true);
    setErrorBanner('');

    fetch(`/api/doctor-chat?projectId=${encodeURIComponent(projectId)}`, {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || 'Failed to load demo session.');
        if (cancelled) return;

        if (data.usage) {
          setUsage(data.usage);
        }

        const loaded: DemoChatMessage[] = Array.isArray(data.messages) ? data.messages : [];
        setMessages(loaded.length > 0 ? [INITIAL_GREETING, ...loaded] : [INITIAL_GREETING]);
      })
      .catch((err) => {
        if (!cancelled) {
          console.error('Demo load error:', err);
          setErrorBanner(err.message || 'Could not load chat history.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingHistory(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeDemoProject, session?.access_token, projectId, setUsage]);

  if (!activeDemoProject) return null;

  const remaining = isAdmin ? 999 : usage?.remaining ?? 5;
  const maxMessages = usage?.maxMessages ?? 5;
  const messagesUsed = usage?.messagesUsed ?? 0;
  const isLimitReached = !isAdmin && remaining <= 0;

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || sending || isLimitReached) return;

    if (!user || !session?.access_token) {
      openAuthModal('login');
      return;
    }

    setErrorBanner('');
    if (!textToSend) setInput('');

    const optimisticUserMsg: DemoChatMessage = {
      id: `temp-user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    setMessages((prev) => [...prev, optimisticUserMsg]);
    setSending(true);

    try {
      const res = await fetch('/api/doctor-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          message: trimmed,
          projectId,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (data.usage) {
        setUsage(data.usage);
      }

      if (!res.ok) {
        // Remove optimistic message on upstream failure so user isn't misled
        if (res.status !== 429) {
          setMessages((prev) => prev.filter((m) => m.id !== optimisticUserMsg.id));
        }
        setErrorBanner(data.error || 'Could not process your request.');
        return;
      }

      const assistantMsg: DemoChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Send demo message error:', err);
      setMessages((prev) => prev.filter((m) => m.id !== optimisticUserMsg.id));
      setErrorBanner('Network error while connecting to AI backend. Please retry.');
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <AnimatePresence>
      <div
        data-lenis-prevent
        className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeDemoModal}
          className="fixed inset-0 bg-[#0F2419]/50 dark:bg-slate-950/85 backdrop-blur-xl"
        />

        {/* Chat Demo Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 24 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="relative w-full max-w-3xl h-[88vh] max-h-[760px] flex flex-col rounded-3xl bg-white/95 dark:bg-slate-950/95 border border-emerald-600/25 dark:border-emerald-500/35 overflow-hidden z-10 shadow-2xl"
        >
          {/* Top Bar */}
          <div className="px-5 py-4 sm:px-7 border-b border-emerald-900/10 dark:border-white/10 bg-[#F4F7F0]/95 dark:bg-slate-900/70 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 p-[1.5px] shrink-0">
                <div className="w-full h-full rounded-[14px] bg-white dark:bg-slate-950 flex items-center justify-center text-emerald-700 dark:text-emerald-300">
                  {getIcon('Stethoscope', { size: 20 })}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#0F2419] dark:text-white">
                    {activeDemoProject.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100/90 dark:bg-emerald-500/15 border border-emerald-600/25 dark:border-emerald-400/30 text-[10px] font-mono text-emerald-800 dark:text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse" />
                    LIVE n8n
                  </span>
                </div>
                <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                  Trial Sandbox • Bengali / Banglish / English Medical Support
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              {/* Quota / Admin Badge */}
              {user && (
                <div
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold border flex items-center gap-1.5 ${
                    isAdmin
                      ? 'bg-emerald-100 dark:bg-emerald-500/20 border-emerald-600/30 dark:border-emerald-400/40 text-emerald-800 dark:text-emerald-200'
                      : isLimitReached
                      ? 'bg-rose-100 dark:bg-rose-500/15 border-rose-500/40 dark:border-rose-400/40 text-rose-800 dark:text-rose-300'
                      : 'bg-emerald-100/90 dark:bg-emerald-500/15 border-emerald-600/30 dark:border-emerald-400/40 text-emerald-800 dark:text-emerald-300'
                  }`}
                >
                  {isAdmin ? (
                    <>
                      {getIcon('ShieldCheck', { size: 14 })}
                      <span>Admin • Unlimited</span>
                    </>
                  ) : (
                    <>
                      {getIcon('MessageSquare', { size: 13 })}
                      <span>
                        {remaining}/{maxMessages} SMS বাকি
                      </span>
                    </>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={closeDemoModal}
                aria-label="Close live demo"
                className="p-2 rounded-full bg-emerald-950/5 hover:bg-emerald-950/10 dark:bg-white/5 dark:hover:bg-white/15 text-[#0F2419] dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer"
              >
                {getIcon('X', { size: 18 })}
              </button>
            </div>
          </div>

          {/* Usage Progress Bar for Standard Users */}
          {user && !isAdmin && (
            <div className="px-6 py-2 bg-[#FAFBF7] dark:bg-slate-950/80 border-b border-emerald-900/10 dark:border-white/5 flex items-center justify-between gap-4">
              <div className="flex-1 h-1.5 rounded-full bg-emerald-900/10 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    isLimitReached
                      ? 'bg-rose-500'
                      : 'bg-gradient-to-r from-emerald-600 to-teal-500'
                  }`}
                  style={{ width: `${Math.min((messagesUsed / maxMessages) * 100, 100)}%` }}
                />
              </div>
              <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 shrink-0">
                Used: {messagesUsed} / {maxMessages} SMS
              </span>
            </div>
          )}

          {/* Chat Message Stream */}
          <div data-lenis-prevent className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 relative">
            {loadingHistory ? (
              <div className="flex items-center justify-center h-full gap-3 text-slate-600 dark:text-slate-400 text-sm font-mono">
                <span className="w-5 h-5 border-2 border-emerald-500/30 border-t-emerald-600 dark:border-t-emerald-400 rounded-full animate-spin" />
                <span>Loading your secure trial session...</span>
              </div>
            ) : (
              <>
                {messages.map((msg) => {
                  const isAssistant = msg.role === 'assistant';
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${isAssistant ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                          isAssistant
                            ? 'bg-[#F4F7F0] dark:bg-slate-900/80 border border-emerald-600/20 dark:border-emerald-500/20 text-[#0F2419] dark:text-slate-100 rounded-tl-sm shadow-sm'
                            : 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white shadow-md rounded-tr-sm'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 text-[10px] font-mono opacity-75 mb-1">
                          <span>{isAssistant ? 'Dr. AI Assistant' : user?.email?.split('@')[0] || 'You'}</span>
                        </div>
                        <div>{msg.content}</div>
                      </div>
                    </motion.div>
                  );
                })}

                {sending && (
                  <div className="flex justify-start">
                    <div className="bg-[#F4F7F0] dark:bg-slate-900/80 border border-emerald-600/20 dark:border-emerald-500/20 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2 text-xs font-mono text-emerald-800 dark:text-emerald-300 shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
                      <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-bounce" style={{ animationDelay: '0.3s' }} />
                      <span className="ml-1">Doctor AI চিন্তা করছে...</span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </>
            )}

            {/* Gate Overlay if NOT Logged In */}
            {!user && (
              <div className="mt-6 p-6 sm:p-8 rounded-3xl bg-[#F4F7F0]/95 dark:bg-slate-900/90 border border-emerald-600/30 dark:border-emerald-500/40 text-center shadow-lg">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto mb-3 border border-emerald-600/25 dark:border-emerald-400/30">
                  {getIcon('Lock', { size: 22 })}
                </div>
                <h4 className="font-display font-bold text-lg sm:text-xl text-[#0F2419] dark:text-white mb-2">
                  লাইভ ডেমো টেস্ট করতে লগইন করুন (ফ্রি ৫টি মেসেজ)
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto mb-5">
                  Sign in instantly with Gmail or create a simple free account to unlock 5 live trial messages with the n8n Bengali Doctor AI Agent.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={!isConfigured}
                    onClick={() => signInWithGoogle()}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white hover:bg-emerald-50 dark:hover:bg-slate-100 text-slate-900 border border-emerald-900/15 dark:border-transparent font-semibold text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {getIcon('Google', { size: 16 })}
                    <span>Continue with Gmail</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuthModal('signup')}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-600 text-white font-bold text-xs sm:text-sm cursor-pointer shadow-lg"
                  >
                    Create Simple Account
                  </button>
                </div>
              </div>
            )}

            {/* Limit Reached Upgrade Card */}
            {user && isLimitReached && (
              <div className="mt-4 p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50/70 dark:from-emerald-950/70 dark:to-slate-900/90 border border-emerald-600/30 dark:border-emerald-500/40 text-center">
                <h4 className="font-display font-bold text-base sm:text-lg text-[#0F2419] dark:text-white mb-1">
                  আপনার ৫টি ফ্রি ট্রায়াল মেসেজ সম্পন্ন হয়েছে!
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-lg mx-auto mb-4">
                  You have tested all 5 trial messages. Want a custom Bengali/English AI Healthcare or Customer Support chatbot built for your own business?
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/${personalInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold flex items-center gap-2"
                  >
                    {getIcon('MessageSquare', { size: 14 })}
                    <span>WhatsApp Pankaj</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={closeDemoModal}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-600 text-white font-mono text-xs font-bold"
                  >
                    Book Full Integration
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Error Banner */}
          {errorBanner && (
            <div className="mx-4 sm:mx-6 mb-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/70 border border-rose-500/40 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
              {getIcon('AlertCircle', { size: 15, className: 'shrink-0 mt-0.5 text-rose-600 dark:text-rose-400' })}
              <span>{errorBanner}</span>
            </div>
          )}

          {/* Quick Prompt Suggestions + Input Form */}
          <div className="p-4 sm:p-5 border-t border-emerald-900/10 dark:border-white/10 bg-[#F4F7F0]/95 dark:bg-slate-900/70">
            {user && !isLimitReached && (
              <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none">
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase shrink-0">
                  Quick Try:
                </span>
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={sending}
                    onClick={() => sendMessage(q)}
                    className="shrink-0 px-3 py-1 rounded-full text-[11px] bg-white hover:bg-emerald-50 border border-emerald-900/15 hover:border-emerald-600/40 text-slate-700 hover:text-emerald-800 dark:bg-white/5 dark:hover:bg-emerald-500/20 dark:border-white/10 dark:hover:border-emerald-400/40 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={!user || sending || isLimitReached}
                placeholder={
                  !user
                    ? 'Please sign in first to test the chatbot...'
                    : isLimitReached
                    ? '5/5 demo messages used — Contact Pankaj to unlock unlimited!'
                    : 'আপনার স্বাস্থ্য সমস্যা লিখুন (যেমন: পেটে ব্যথা, জ্বর)...'
                }
                className="flex-1 px-4 py-3 rounded-2xl bg-white dark:bg-slate-950/80 border border-emerald-900/15 dark:border-white/10 text-[#0F2419] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-emerald-600 dark:focus:border-emerald-400 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!user || sending || isLimitReached || !input.trim()}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-600 text-white font-bold text-sm flex items-center gap-2 shadow-lg hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-40 shrink-0"
              >
                <span className="hidden sm:inline">Send</span>
                {getIcon('Send', { size: 16 })}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
