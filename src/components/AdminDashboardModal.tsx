import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { getIcon } from '../utils/icons';

interface AdminUserRow {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: 'user' | 'admin';
  is_blocked: boolean;
  created_at: string;
  usages: {
    project_id: string;
    messages_used: number;
    max_messages: number;
  }[];
}

interface AdminInquiryRow {
  id: string;
  created_at: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'in_progress' | 'resolved' | 'archived';
}

export const AdminDashboardModal: React.FC = () => {
  const { isAdmin, isAdminModalOpen, closeAdminModal, session, refreshAccount } = useAuth();
  const [activeTab, setActiveTab] = useState<'users' | 'inquiries'>('users');
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiryRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchAdminData = useCallback(async () => {
    if (!session?.access_token || !isAdmin) return;
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/admin', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Failed to load admin data.');

      setUsers(data.users || []);
      setInquiries(data.inquiries || []);
    } catch (err: any) {
      console.error('Admin fetch error:', err);
      setErrorMsg(err.message || 'Unable to load admin records.');
    } finally {
      setLoading(false);
    }
  }, [session?.access_token, isAdmin]);

  useEffect(() => {
    if (isAdminModalOpen && isAdmin) {
      fetchAdminData();
    }
  }, [isAdminModalOpen, isAdmin, fetchAdminData]);

  if (!isAdmin || !isAdminModalOpen) return null;

  const handleResetQuota = async (targetUserId: string) => {
    if (!session?.access_token) return;
    setActionBusyId(targetUserId);
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          action: 'reset_quota',
          targetUserId,
          projectId: 'doctor-ai-chatbot',
          maxMessages: 5,
        }),
      });
      if (res.ok) {
        await fetchAdminData();
        await refreshAccount();
      }
    } finally {
      setActionBusyId(null);
    }
  };

  const handleToggleBlock = async (targetUserId: string, currentlyBlocked: boolean) => {
    if (!session?.access_token) return;
    setActionBusyId(targetUserId);
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          action: 'toggle_block',
          targetUserId,
          isBlocked: !currentlyBlocked,
        }),
      });
      if (res.ok) {
        await fetchAdminData();
      }
    } finally {
      setActionBusyId(null);
    }
  };

  const handleStatusChange = async (inquiryId: string, status: string) => {
    if (!session?.access_token) return;
    setActionBusyId(inquiryId);
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          action: 'update_inquiry_status',
          inquiryId,
          status,
        }),
      });
      if (res.ok) {
        await fetchAdminData();
      }
    } finally {
      setActionBusyId(null);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[105] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAdminModal}
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          className="relative w-full max-w-5xl max-h-[88vh] flex flex-col rounded-3xl glass-panel-glow bg-slate-950/95 border border-purple-500/35 overflow-hidden z-10 shadow-2xl"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 bg-slate-900/70">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-purple-500/20 border border-purple-400/40 text-purple-300 flex items-center justify-center">
                {getIcon('ShieldCheck', { size: 22 })}
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xl text-white">
                  Admin Command Center
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Manage Demo Users, 5-SMS Trial Quotas &amp; Contact Inquiries
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={fetchAdminData}
                disabled={loading}
                className="px-3.5 py-2 rounded-xl glass-panel border border-white/10 text-xs font-mono text-cyan-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
              >
                {getIcon('RefreshCw', { size: 14, className: loading ? 'animate-spin' : '' })}
                <span>Refresh</span>
              </button>
              <button
                onClick={closeAdminModal}
                aria-label="Close Admin Panel"
                className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                {getIcon('X', { size: 18 })}
              </button>
            </div>
          </div>

          {/* Summary Bar + Tabs */}
          <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('users')}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 cursor-pointer transition-all ${
                  activeTab === 'users'
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white'
                    : 'glass-panel text-slate-400 hover:text-white'
                }`}
              >
                {getIcon('Users', { size: 14 })}
                <span>Demo Users ({users.length})</span>
              </button>
              <button
                onClick={() => setActiveTab('inquiries')}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 cursor-pointer transition-all ${
                  activeTab === 'inquiries'
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white'
                    : 'glass-panel text-slate-400 hover:text-white'
                }`}
              >
                {getIcon('Mail', { size: 14 })}
                <span>Contact Inquiries ({inquiries.length})</span>
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6">
            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200">
                {errorMsg}
              </div>
            )}

            {loading && users.length === 0 ? (
              <div className="py-16 text-center text-sm font-mono text-slate-400">
                Loading admin records...
              </div>
            ) : activeTab === 'users' ? (
              <div className="space-y-3">
                {users.length === 0 ? (
                  <p className="text-sm text-slate-400 text-center py-10">
                    No registered users yet.
                  </p>
                ) : (
                  users.map((u) => {
                    const docUsage = u.usages?.find((x) => x.project_id === 'doctor-ai-chatbot');
                    const used = docUsage?.messages_used ?? 0;
                    const max = docUsage?.max_messages ?? 5;

                    return (
                      <div
                        key={u.id}
                        className="glass-panel rounded-2xl p-4 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-display font-bold text-white text-sm">
                              {u.full_name || 'Unnamed User'}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                                u.role === 'admin'
                                  ? 'bg-purple-500/20 text-purple-300 border border-purple-400/30'
                                  : 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/25'
                              }`}
                            >
                              {u.role}
                            </span>
                            {u.is_blocked && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-rose-500/20 text-rose-300 border border-rose-500/30">
                                BLOCKED
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-mono text-slate-400 mt-0.5">{u.email}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-200">
                            Doctor AI: {u.role === 'admin' ? `${used} (∞)` : `${used} / ${max} SMS`}
                          </span>

                          {u.role !== 'admin' && (
                            <>
                              <button
                                onClick={() => handleResetQuota(u.id)}
                                disabled={actionBusyId === u.id}
                                className="px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-xs font-mono text-cyan-300 cursor-pointer disabled:opacity-50"
                              >
                                Reset 5 SMS
                              </button>
                              <button
                                onClick={() => handleToggleBlock(u.id, u.is_blocked)}
                                disabled={actionBusyId === u.id}
                                className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-xs font-mono text-rose-300 cursor-pointer disabled:opacity-50"
                              >
                                {u.is_blocked ? 'Unblock' : 'Block'}
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {inquiries.length === 0 ? (
                  <p className="text-sm text-slate-400 text-center py-10">
                    No contact inquiries received yet.
                  </p>
                ) : (
                  inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="glass-panel rounded-2xl p-5 border border-white/10 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-display font-bold text-white text-sm">
                            {inq.name}
                          </span>{' '}
                          <span className="text-xs font-mono text-cyan-300">({inq.email})</span>
                        </div>

                        <select
                          value={inq.status}
                          disabled={actionBusyId === inq.id}
                          onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-white/15 text-xs font-mono text-slate-200"
                        >
                          <option value="unread">unread</option>
                          <option value="in_progress">in_progress</option>
                          <option value="resolved">resolved</option>
                          <option value="archived">archived</option>
                        </select>
                      </div>
                      <p className="text-xs font-mono text-purple-300">{inq.subject}</p>
                      <p className="text-xs text-slate-300 leading-relaxed">{inq.message}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
