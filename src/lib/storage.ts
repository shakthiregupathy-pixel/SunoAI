// Local persistence for profile, settings, saved schemes and conversation
// history. Everything stays in this browser (localStorage); no sensitive
// data is stored — see PRIVACY_NOTE.
//
// Data is scoped per signed-in user: keys are `suno:u:<userId>:<key>` while
// a user is signed in and `suno:g:<key>` for signed-out (guest) use, so two
// accounts on the same device never see each other's schemes or history.
// Legacy pre-auth data under `suno:<key>` is migrated into a user's scope
// the first time they sign in.

import { DEFAULT_PROFILE, type UserProfile } from '@/lib/eligibility';
import type { Occupation } from '@/lib/eligibility';

const GUEST_PREFIX = 'suno:g:';
const LEGACY_PREFIX = 'suno:';

let activePrefix = GUEST_PREFIX;

function key(name: string): string {
  return activePrefix + name;
}

function legacyKey(name: string): string {
  return LEGACY_PREFIX + name;
}

export function setStorageUser(userId: string | null) {
  activePrefix = userId ? `suno:u:${userId}:` : GUEST_PREFIX;
  if (!userId) return;
  // One-time migration: seed this user's scope from legacy pre-auth data
  // if the scope is empty, so nothing they saved before signing in is lost.
  for (const name of ['profile', 'settings', 'saved', 'conversations']) {
    const scoped = localStorage.getItem(key(name));
    const legacy = localStorage.getItem(legacyKey(name));
    if (!scoped && legacy) localStorage.setItem(key(name), legacy);
  }
}

export const PRIVACY_NOTE =
  'SUNO AI keeps your information only in this browser — nothing is sent to a server. ' +
  'We never ask for Aadhaar, bank details or passwords. Your answers, saved schemes and ' +
  'conversations stay on your device until you clear them, and clearing cannot be undone.';

// ---------- types ----------

export interface UserSettings {
  language: string; // assistant language code: 'en' | 'hi' | 'ta'
  voiceEnabled: boolean;
  speechRate: number; // 0.6 – 1.4
  reduceMotion: boolean;
  highContrast: boolean;
  largerText: boolean;
}

export const DEFAULT_SETTINGS: UserSettings = {
  language: 'en',
  voiceEnabled: true,
  speechRate: 0.98,
  reduceMotion: false,
  highContrast: false,
  largerText: false,
};

export interface SavedScheme {
  id: string;
  savedAt: string; // ISO date
}

export interface StoredMessage {
  sender: 'user' | 'assistant';
  text: string;
  at: string; // ISO timestamp
}

export interface StoredConversation {
  id: string;
  title: string;
  langCode: string;
  startedAt: string; // ISO timestamp
  updatedAt: string;
  messages: StoredMessage[];
}

// ---------- low-level helpers ----------

function read<T>(name: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key(name));
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) } as T;
  } catch {
    return fallback;
  }
}

function write(name: string, value: unknown) {
  try {
    localStorage.setItem(key(name), JSON.stringify(value));
  } catch {
    // storage full or blocked — prototype fails silently
  }
}

function readList<T>(name: string): T[] {
  try {
    const raw = localStorage.getItem(key(name));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeList<T>(name: string, list: T[]) {
  try {
    localStorage.setItem(key(name), JSON.stringify(list));
  } catch {
    // ignore
  }
}

// ---------- profile (per signed-in user) ----------

export interface StoredProfile extends UserProfile {
  name: string;
}

export const DEFAULT_STORED_PROFILE: StoredProfile = {
  name: '',
  ...DEFAULT_PROFILE,
};

export function loadProfile(): StoredProfile {
  // Merge order matters: fallback object first so stored keys win.
  return { ...DEFAULT_STORED_PROFILE, ...read<StoredProfile>('profile', DEFAULT_STORED_PROFILE) };
}

export function saveProfile(p: StoredProfile) {
  write('profile', p);
}

export function clearProfile() {
  localStorage.removeItem(key('profile'));
}

// ---------- settings (per signed-in user) ----------

export function loadSettings(): UserSettings {
  return read<UserSettings>('settings', DEFAULT_SETTINGS);
}

export function saveSettings(s: UserSettings) {
  write('settings', s);
}

// ---------- saved schemes (per signed-in user) ----------

export function loadSavedSchemes(): SavedScheme[] {
  return readList<SavedScheme>('saved');
}

export function isSchemeSaved(id: string): boolean {
  return loadSavedSchemes().some((s) => s.id === id);
}

export function saveScheme(id: string) {
  const list = loadSavedSchemes();
  if (!list.some((s) => s.id === id)) {
    list.unshift({ id, savedAt: new Date().toISOString() });
    writeList('saved', list);
  }
}

export function unsaveScheme(id: string) {
  writeList('saved', loadSavedSchemes().filter((s) => s.id !== id));
}

export function clearSavedSchemes() {
  writeList('saved', []);
}

// ---------- conversations (per signed-in user) ----------

export function loadConversations(): StoredConversation[] {
  return readList<StoredConversation>('conversations');
}

export function saveConversation(conv: StoredConversation) {
  const list = loadConversations().filter((c) => c.id !== conv.id);
  list.unshift(conv);
  writeList('conversations', list.slice(0, 30)); // keep the most recent 30
}

export function deleteConversation(id: string) {
  writeList('conversations', loadConversations().filter((c) => c.id !== id));
}

export function clearConversations() {
  writeList('conversations', []);
}

// ---------- clear everything ----------

export function clearAllPersonalData() {
  clearProfile();
  clearSavedSchemes();
  clearConversations();
  localStorage.removeItem(key('settings'));
}
