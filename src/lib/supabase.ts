// Supabase client singleton.
//
// Env vars are injected by Vite from the server-side SUPABASE_URL and
// SUPABASE_ANON_KEY (see vite.config.ts `define`). Both are public-safe —
// the anon key is designed for browser use and RLS protects all data.
// The service_role key and DB URL are NEVER exposed to the browser.
//
// If the vars are absent (e.g. local dev without Supabase), `supabase`
// is null and the app falls back to a clearly-labeled local demo auth
// mode (see src/lib/authContext.tsx).

import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

// ---------- profiles table helper ----------

export interface ProfileRow {
  id: string;        // matches auth.users.id
  full_name: string;
  preferred_language: string; // 'en' | 'hi' | 'ta'
  state: string;
  created_at: string;
}

export async function fetchProfile(userId: string): Promise<ProfileRow | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, preferred_language, state, created_at')
    .eq('id', userId)
    .maybeSingle();
  if (error) return null;
  return data as ProfileRow | null;
}

export async function upsertProfile(row: Partial<ProfileRow> & { id: string }): Promise<ProfileRow | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .upsert(row, { onConflict: 'id' })
    .select('id, full_name, preferred_language, state, created_at')
    .maybeSingle();
  if (error) return null;
  return data as ProfileRow | null;
}
