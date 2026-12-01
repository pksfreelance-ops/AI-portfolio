import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import {
  supabase,
  isSupabaseConfigured,
  type UserProfile,
  type DemoUsage,
} from '../lib/supabase';
import type { ProjectItem } from '../data';

interface AuthResult {
  error?: string;
  requiresEmailVerification?: boolean;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  usage: DemoUsage | null;
  loading: boolean;
  isAdmin: boolean;
  isConfigured: boolean;
  // Auth actions
  signInWithGoogle: () => Promise<AuthResult>;
  signInWithEmail: (email: string, password: string) => Promise<AuthResult>;
  signUpWithEmail: (fullName: string, email: string, password: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  refreshAccount: () => Promise<void>;
  setUsage: React.Dispatch<React.SetStateAction<DemoUsage | null>>;
  // Modal controls
  isAuthModalOpen: boolean;
  authModalInitialTab: 'login' | 'signup';
  openAuthModal: (tab?: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  activeDemoProject: ProjectItem | null;
  openDemoModal: (project: ProjectItem) => void;
  closeDemoModal: () => void;
  isAdminModalOpen: boolean;
  openAdminModal: () => void;
  closeAdminModal: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ADMIN_EMAIL = 'pksfreelance@gmail.com';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [usage, setUsage] = useState<DemoUsage | null>(null);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalInitialTab, setAuthModalInitialTab] = useState<'login' | 'signup'>('login');
  const [activeDemoProject, setActiveDemoProject] = useState<ProjectItem | null>(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const loadAccountState = useCallback(async (currentSession: Session | null) => {
    if (!currentSession || !supabase) {
      setProfile(null);
      setUsage(null);
      return;
    }

    try {
      // First query public.profiles directly via Supabase RLS
      const { data: profData } = await supabase
        .from('profiles')
        .select('id, email, full_name, avatar_url, role, is_blocked')
        .eq('id', currentSession.user.id)
        .maybeSingle();

      if (profData) {
        setProfile(profData as UserProfile);
      } else {
        // Fallback optimistic profile while server API auto-provisions
        const email = currentSession.user.email || '';
        const isDefaultAdmin = email.toLowerCase() === ADMIN_EMAIL;
        setProfile({
          id: currentSession.user.id,
          email,
          full_name:
            (currentSession.user.user_metadata?.full_name as string) ||
            (currentSession.user.user_metadata?.name as string) ||
            email.split('@')[0] ||
            'User',
          avatar_url:
            (currentSession.user.user_metadata?.avatar_url as string) ||
            (currentSession.user.user_metadata?.picture as string) ||
            null,
          role: isDefaultAdmin ? 'admin' : 'user',
          is_blocked: false,
        });
      }

      const { data: usageData } = await supabase
        .from('demo_usage')
        .select('messages_used, max_messages')
        .eq('user_id', currentSession.user.id)
        .eq('project_id', 'doctor-ai-chatbot')
        .maybeSingle();

      const isAdminRole =
        profData?.role === 'admin' ||
        currentSession.user.email?.toLowerCase() === ADMIN_EMAIL;

      const used = usageData?.messages_used ?? 0;
      const max = usageData?.max_messages ?? 5;

      setUsage({
        messagesUsed: used,
        maxMessages: max,
        remaining: isAdminRole ? 999 : Math.max(max - used, 0),
        isAdmin: isAdminRole,
      });
    } catch (err) {
      console.error('Failed to load profile/usage state:', err);
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      loadAccountState(data.session).finally(() => {
        if (mounted) setLoading(false);
      });
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      loadAccountState(nextSession);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [loadAccountState]);

  const refreshAccount = useCallback(async () => {
    await loadAccountState(session);
  }, [loadAccountState, session]);

  const signInWithGoogle = async (): Promise<AuthResult> => {
    if (!supabase) {
      return { error: 'Supabase is not configured yet. Please add VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY.' };
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) return { error: error.message };
    return {};
  };

  const signInWithEmail = async (email: string, password: string): Promise<AuthResult> => {
    if (!supabase) {
      return { error: 'Supabase is not configured yet.' };
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) return { error: error.message };
    if (data.session) {
      setIsAuthModalOpen(false);
    }
    return {};
  };

  const signUpWithEmail = async (
    fullName: string,
    email: string,
    password: string
  ): Promise<AuthResult> => {
    if (!supabase) {
      return { error: 'Supabase is not configured yet.' };
    }
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
        emailRedirectTo: window.location.origin,
      },
    });
    if (error) return { error: error.message };

    // If email verification is disabled in Supabase, session is returned immediately
    if (data.session) {
      setIsAuthModalOpen(false);
      return { requiresEmailVerification: false };
    }

    // If email confirmation is required by Supabase Auth settings
    return { requiresEmailVerification: true };
  };

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setProfile(null);
    setUsage(null);
    setIsAdminModalOpen(false);
  };

  const openAuthModal = (tab: 'login' | 'signup' = 'login') => {
    setAuthModalInitialTab(tab);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => setIsAuthModalOpen(false);
  const openDemoModal = (project: ProjectItem) => setActiveDemoProject(project);
  const closeDemoModal = () => setActiveDemoProject(null);
  const openAdminModal = () => setIsAdminModalOpen(true);
  const closeAdminModal = () => setIsAdminModalOpen(false);

  const isAdmin =
    profile?.role === 'admin' || user?.email?.toLowerCase() === ADMIN_EMAIL;

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        usage,
        loading,
        isAdmin,
        isConfigured: isSupabaseConfigured,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        signOut,
        refreshAccount,
        setUsage,
        isAuthModalOpen,
        authModalInitialTab,
        openAuthModal,
        closeAuthModal,
        activeDemoProject,
        openDemoModal,
        closeDemoModal,
        isAdminModalOpen,
        openAdminModal,
        closeAdminModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
};
