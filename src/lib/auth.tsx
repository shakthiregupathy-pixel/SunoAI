// Authentication context for SUNO AI.
//
// Two modes, chosen automatically at startup:
// 1. Supabase Auth — real email/password auth when Supabase is configured.
//    Sessions persist via Supabase's built-in session storage.
// 2. Local demo mode — clearly labeled fallback when no Supabase credentials
//    exist. Accounts live in this browser only; passwords are stored as
//    SHA-256 hashes (never plain text). This is a DEMO convenience, not
//    production authentication.

import {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
} from 'react';
import type { ReactNode } from 'react';
import { supabase, isSupabaseConfigured, fetchProfile, upsertProfile } from '@/lib/supabase';
import { setStorageUser } from '@/lib/storage';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  preferredLanguage: string;
  state: string;
  createdAt: string;
}

export interface SignUpFields {
  fullName: string;
  email: string;
  password: string;
  preferredLanguage: string;
  state: string;
}

export interface ProfileUpdates {
  fullName?: string;
  preferredLanguage?: string;
  state?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  isDemoMode: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (fields: SignUpFields) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error?: string; sent?: boolean }>;
  updateProfile: (updates: ProfileUpdates) => Promise<{ error?: string }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// ---------- local demo auth (no Supabase) ----------

const DEMO_ACCOUNTS_KEY = 'suno:demo-accounts';
const DEMO_SESSION_KEY = 'suno:demo-session';

interface DemoAccount {
  id: string;
  email: string;
  fullName: string;
  preferredLanguage: string;
  state: string;
  passwordHash: string;
  createdAt: string;
}

function readDemoAccounts(): DemoAccount[] {
  try {
    const raw = localStorage.getItem(DEMO_ACCOUNTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeDemoAccounts(accounts: DemoAccount[]) {
  localStorage.setItem(DEMO_ACCOUNTS_KEY, JSON.stringify(accounts));
}

async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(`suno-demo::${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function accountToUser(a: DemoAccount): AuthUser {
  return {
    id: a.id,
    email: a.email,
    fullName: a.fullName,
    preferredLanguage: a.preferredLanguage,
    state: a.state,
    createdAt: a.createdAt,
  };
}

// ---------- provider ----------

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const isDemoMode = !isSupabaseConfigured;

  useEffect(() => {
    if (supabase) {
      let mounted = true;

      supabase.auth.getSession().then(async ({ data }) => {
        if (!mounted) return;
        const sessionUser = data.session?.user ?? null;
        if (sessionUser) {
          const profile = await fetchProfile(sessionUser.id);
          if (!mounted) return;
          setUser({
            id: sessionUser.id,
            email: sessionUser.email ?? '',
            fullName: profile?.full_name ?? (sessionUser.user_metadata?.full_name as string) ?? '',
            preferredLanguage: profile?.preferred_language ?? 'en',
            state: profile?.state ?? '',
            createdAt: sessionUser.created_at ?? new Date().toISOString(),
          });
        } else {
          setUser(null);
        }
        setLoading(false);
      });

      const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
        (async () => {
          const sessionUser = session?.user ?? null;
          if (event === 'SIGNED_OUT' || !sessionUser) {
            setUser(null);
            setStorageUser(null);
            return;
          }
          if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
            const profile = await fetchProfile(sessionUser.id);
            setUser({
              id: sessionUser.id,
              email: sessionUser.email ?? '',
              fullName: profile?.full_name ?? (sessionUser.user_metadata?.full_name as string) ?? '',
              preferredLanguage: profile?.preferred_language ?? 'en',
              state: profile?.state ?? '',
              createdAt: sessionUser.created_at ?? new Date().toISOString(),
            });
            setStorageUser(sessionUser.id);
          }
        })();
      });

      return () => {
        mounted = false;
        sub.subscription.unsubscribe();
      };
    }

    // demo mode: restore session from localStorage
    try {
      const raw = localStorage.getItem(DEMO_SESSION_KEY);
      if (raw) {
        const account = readDemoAccounts().find((a) => a.id === JSON.parse(raw).id);
        if (account) {
          setUser(accountToUser(account));
          setStorageUser(account.id);
        }
      }
    } catch {
      // ignore malformed session
    }
    setLoading(false);
    return undefined;
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        if (error.message === 'Invalid login credentials') {
          return { error: 'Incorrect email or password. Please try again.' };
        }
        return { error: error.message };
      }
      return {};
    }
    // demo mode
    const accounts = readDemoAccounts();
    const account = accounts.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
    if (!account) return { error: 'No account found with that email. Create one first.' };
    const hash = await hashPassword(password);
    if (hash !== account.passwordHash) return { error: 'Incorrect password. Please try again.' };
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify({ id: account.id }));
    setUser(accountToUser(account));
    setStorageUser(account.id);
    return {};
  }, []);

  const signUp = useCallback(async (fields: SignUpFields) => {
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: fields.email,
        password: fields.password,
        options: { data: { full_name: fields.fullName } },
      });
      if (error) {
        if (error.message.toLowerCase().includes('already registered')) {
          return { error: 'An account with this email already exists. Try signing in.' };
        }
        return { error: error.message };
      }
      if (!data.session) {
        return { error: 'Please check your email to confirm your account, then sign in.' };
      }
      if (data.user) {
        await upsertProfile({
          id: data.user.id,
          full_name: fields.fullName,
          preferred_language: fields.preferredLanguage,
          state: fields.state,
        });
      }
      return {};
    }
    // demo mode
    const email = fields.email.trim().toLowerCase();
    const accounts = readDemoAccounts();
    if (accounts.some((a) => a.email.toLowerCase() === email)) {
      return { error: 'An account with this email already exists. Try signing in.' };
    }
    const account: DemoAccount = {
      id: crypto.randomUUID(),
      email,
      fullName: fields.fullName.trim(),
      preferredLanguage: fields.preferredLanguage,
      state: fields.state,
      passwordHash: await hashPassword(fields.password),
      createdAt: new Date().toISOString(),
    };
    writeDemoAccounts([...accounts, account]);
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify({ id: account.id }));
    setUser(accountToUser(account));
    setStorageUser(account.id);
    return {};
  }, []);

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
      return;
    }
    localStorage.removeItem(DEMO_SESSION_KEY);
    setUser(null);
    setStorageUser(null);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    if (supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) return { error: error.message };
      return { sent: true };
    }
    return { error: 'Password reset by email is not available in local demo mode.' };
  }, []);

  const updateProfile = useCallback(async (updates: ProfileUpdates) => {
    if (!user) return { error: 'Not signed in.' };
    if (supabase) {
      const row = await upsertProfile({
        id: user.id,
        full_name: updates.fullName ?? user.fullName,
        preferred_language: updates.preferredLanguage ?? user.preferredLanguage,
        state: updates.state ?? user.state,
      });
      if (row === null) return { error: 'Could not save your profile. Please try again.' };
      setUser({ ...user, ...updates });
      return {};
    }
    // demo mode
    const accounts = readDemoAccounts().map((a) =>
      a.id === user.id ? { ...a, ...updates } : a,
    );
    writeDemoAccounts(accounts);
    const updated = accounts.find((a) => a.id === user.id);
    if (updated) setUser(accountToUser(updated));
    return {};
  }, [user]);

  const value = useMemo<AuthContextValue>(() => ({
    user, loading, isDemoMode, signIn, signUp, signOut, resetPassword, updateProfile,
  }), [user, loading, isDemoMode, signIn, signUp, signOut, resetPassword, updateProfile]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function firstNameOf(name: string): string {
  const first = name.trim().split(/\s+/)[0];
  return first || 'there';
}
