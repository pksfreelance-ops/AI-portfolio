import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL ||
  '';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: 'user' | 'admin';
  is_blocked: boolean;
}

export interface DemoUsage {
  messagesUsed: number;
  maxMessages: number;
  remaining: number;
  isAdmin: boolean;
}

export interface DemoChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at?: string;
}

export interface ContactInquiry {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const submitContactInquiry = async (data: ContactInquiry) => {
  if (!supabase) {
    console.info('Supabase not yet configured. Operating in preview mode.');
    return { success: true, mode: 'preview' as const };
  }

  const { error } = await supabase.from('contact_inquiries').insert([
    {
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      status: 'unread',
    },
  ]);

  if (error) {
    console.error('Supabase submission error:', error);
    throw error;
  }

  return { success: true, mode: 'supabase' as const };
};
