// My Profile page — shows account details and lets the user edit
// name, preferred language and state. Changes propagate immediately
// through the auth context (dashboard, avatar, assistant all re-render).

import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Mail, CalendarDays, Languages as LanguagesIcon, MapPin,
  Check, Pencil, X, ShieldCheck,
} from 'lucide-react';
import { Starfield } from '@/components/Starfield';
import { useAuth, initialsOf } from '@/lib/auth';
import { LANGUAGES } from '@/lib/languages';
import { STATES } from '@/lib/schemesData';
import { DemoModeNotice } from './AuthShared';

const EASE = [0.22, 1, 0.36, 1] as const;

export function MyProfilePage() {
  const { user, isDemoMode, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [editing, setEditing] = useState(searchParams.get('edit') === '1');
  const [fullName, setFullName] = useState('');
  const [language, setLanguage] = useState('en');
  const [state, setState] = useState('');
  const [saving, setSaving] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setLanguage(user.preferredLanguage);
      setState(user.state);
    }
  }, [user]);

  if (!user) return null;

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
      return iso;
    }
  };

  const startEdit = () => {
    setFullName(user.fullName);
    setLanguage(user.preferredLanguage);
    setState(user.state);
    setError('');
    setEditing(true);
  };

  const handleSave = async () => {
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    setSaving(true);
    const { error: err } = await updateProfile({
      fullName: fullName.trim(),
      preferredLanguage: language,
      state,
    });
    setSaving(false);
    if (err) {
      setError(err);
      return;
    }
    setEditing(false);
    setFlash('Profile updated');
    window.setTimeout(() => setFlash(null), 2200);
  };

  const langLabel = LANGUAGES.find((l) => l.code === user.preferredLanguage)?.native ?? user.preferredLanguage;

  return (
    <div className="relative min-h-screen bg-midnight text-ice-50 antialiased overflow-x-hidden">
      <Starfield className="opacity-40" />
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[130vw] sm:w-[90vw] max-w-5xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.12),transparent_62%)] blur-3xl pointer-events-none" />

      {/* top bar */}
      <header className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 pt-5">
        <div className="glass rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-[13px] text-ice-300/70 hover:text-ice-50 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">Back to dashboard</span>
            <span className="sm:hidden">Back</span>
          </button>
          <span className="font-display text-lg tracking-wide text-ice-50 hidden sm:inline">My Profile</span>
          <div className="w-[52px] sm:w-[80px]" />
        </div>
      </header>

      <main className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 pb-24 pt-10">
        {/* saved flash */}
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
          {flash && (
            <motion.p
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-full px-5 py-2.5 text-[12.5px] text-accent-teal flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              {flash}
            </motion.p>
          )}
        </div>

        {isDemoMode && (
          <div className="mb-8">
            <DemoModeNotice />
          </div>
        )}

        {/* avatar + identity card */}
        <div className="glass rounded-3xl p-7 sm:p-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center shadow-[0_0_32px_rgba(41,121,255,0.4)] shrink-0">
              <span className="font-display text-2xl font-semibold text-midnight-950">{initialsOf(user.fullName)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-display text-3xl tracking-tight text-ice-50 truncate">{user.fullName || 'Your profile'}</h1>
              <p className="mt-1.5 flex items-center justify-center sm:justify-start gap-2 text-[13.5px] text-ice-300/60">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{user.email}</span>
              </p>
              {!editing && (
                <button
                  onClick={startEdit}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 text-[12.5px] font-semibold px-4 py-2 transition-transform duration-300 hover:scale-[1.04] active:scale-95"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit Profile
                </button>
              )}
            </div>
          </div>

          {editing ? (
            <div className="mt-8 pt-7 border-t border-ice-300/[0.07] space-y-5">
              {error && (
                <p className="text-[12.5px] text-rose-300 rounded-xl border border-rose-400/30 bg-rose-400/[0.08] px-4 py-3">{error}</p>
              )}
              <label className="block">
                <span className="text-[12px] uppercase tracking-wider2 text-ice-300/50 font-semibold mb-2 block">Full name</span>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-ice-300/12 bg-midnight-800 text-ice-100 text-[15px] px-4 py-3.5 placeholder:text-ice-300/35 outline-none focus:border-accent-teal/50 transition-colors"
                  placeholder="Your name"
                />
              </label>
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="text-[12px] uppercase tracking-wider2 text-ice-300/50 font-semibold mb-2 block">Preferred language</span>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full rounded-xl border border-ice-300/12 bg-midnight-800 text-ice-100 text-[14px] px-4 py-3.5 outline-none focus:border-accent-teal/50 transition-colors cursor-pointer"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l.code} value={l.code}>{l.native} ({l.label})</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-[12px] uppercase tracking-wider2 text-ice-300/50 font-semibold mb-2 block">State</span>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full rounded-xl border border-ice-300/12 bg-midnight-800 text-ice-100 text-[14px] px-4 py-3.5 outline-none focus:border-accent-teal/50 transition-colors cursor-pointer"
                  >
                    <option value="">Not set</option>
                    {STATES.filter((s) => s !== 'All India').map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setEditing(false)}
                  className="flex-1 rounded-xl glass px-5 py-3 text-[13.5px] text-ice-100 hover:border-accent-teal/40 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 text-[13.5px] font-semibold px-5 py-3 hover:shadow-[0_0_32px_rgba(41,121,255,0.45)] transition-shadow disabled:opacity-60 inline-flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  {saving ? 'Saving…' : 'Save changes'}
                </button>
              </div>
            </div>
          ) : (
            <dl className="mt-8 pt-7 border-t border-ice-300/[0.07] grid sm:grid-cols-2 gap-x-8 gap-y-5">
              <DetailRow icon={LanguagesIcon} label="Preferred language" value={langLabel} />
              <DetailRow icon={MapPin} label="State" value={user.state || 'Not set'} />
              <DetailRow icon={CalendarDays} label="Member since" value={formatDate(user.createdAt)} />
              <DetailRow icon={ShieldCheck} label="Account type" value="Email & password" />
            </dl>
          )}
        </div>
      </main>
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-xl bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-accent-teal" />
      </div>
      <div className="min-w-0">
        <dt className="text-[11px] uppercase tracking-wider2 text-ice-300/45 font-semibold">{label}</dt>
        <dd className="mt-0.5 text-[14px] text-ice-100 truncate">{value}</dd>
      </div>
    </div>
  );
}
