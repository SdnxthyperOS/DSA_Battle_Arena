import { createClient, SupabaseClient } from '@supabase/supabase-js';

let supabaseInstance: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  const url = (import.meta.env.VITE_SUPABASE_URL || '').trim();
  const anonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
  return Boolean(
    url &&
    anonKey &&
    !url.includes('your-project-ref') &&
    anonKey !== 'your-supabase-anon-key-here' &&
    anonKey !== 'your-anon-public-key'
  );
}

export function getSupabaseClient(url?: string, anonKey?: string): SupabaseClient | null {
  const supabaseUrl = (url || import.meta.env.VITE_SUPABASE_URL || '').trim();
  const supabaseAnonKey = (anonKey || import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

  if (
    !supabaseUrl ||
    !supabaseAnonKey ||
    supabaseUrl.includes('your-project-ref') ||
    supabaseAnonKey === 'your-supabase-anon-key-here' ||
    supabaseAnonKey === 'your-anon-public-key'
  ) {
    return null;
  }

  if (!supabaseInstance) {
    try {
      supabaseInstance = createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
        realtime: {
          params: {
            eventsPerSecond: 10,
          },
        },
      });
    } catch (e) {
      console.warn('Could not initialize Supabase client:', e);
      return null;
    }
  }

  return supabaseInstance;
}
