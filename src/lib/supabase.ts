import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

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
