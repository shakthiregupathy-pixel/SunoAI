import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, User, Languages as LanguagesIcon, MapPin, Briefcase, CalendarDays,
  Volume2, VolumeX, Gauge, Eye, Contrast, Type, ShieldCheck, Trash2, RotateCcw,
  Check, Sparkles, AlertTriangle,
} from 'lucide-react';
import { Starfield } from '@/components/Starfield';
import { LANGUAGES } from '@/lib/languages';
import { STATES } from '@/lib/schemesData';
import type { Occupation, YesNo } from '@/lib/eligibility';
import {
  loadProfile, saveProfile, clearProfile, loadSettings, saveSettings,
  clearSavedSchemes, clearConversations, clearAllPersonalData, PRIVACY_NOTE,
  DEFAULT_SETTINGS,
  type UserSettings, type StoredProfile,
} from '@/lib/storage';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const OCCUPATIONS: Array<{ value: Occupation; label: string }> = [
  { value: 'student', label: 'Student' },
  { value: 'farmer', label: 'Farmer' },
  { value: 'employee', label: 'Salaried employee' },
  { value: 'self-employed', label: 'Self-employed' },
  { value: 'unemployed', label: 'Currently unemployed' },
  { value: 'homemaker', label: 'Homemaker' },
  { value: 'retired', label: 'Retired' },
];

const AGE_GROUPS: Array<{ value: StoredProfile['ageGroup']; label: string }> = [
  { value: 'child', label: 'Under 18' },
  { value: 'youth', label: '18 – 35' },
  { value: 'adult', label: '36 – 59' },
  { value: 'senior', label: '60 and above' },
];

const YES_NO_LABELS: Array<{ value: YesNo; label: string }> = [
  { value: 'unknown', label: 'Not sure' },
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
];

interface ProfileSettingsProps {
  onExit: () => void;
}

export function ProfileSettings({ onExit }: ProfileSettingsProps) {
  const [profile, setProfile] = useState<StoredProfile>(() => loadProfile());
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());
  const [savedFlash, setSavedFlash] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState<null | 'profile' | 'saved' | 'history' | 'all'>(null);

  const flash = (msg: string) => {
    setSavedFlash(msg);
    window.setTimeout(() => setSavedFlash(null), 2200);
  };

  const updateProfile = (patch: Partial<StoredProfile>) => {
    const next = { ...profile, ...patch };
    setProfile(next);
    saveProfile(next);
    flash('Profile saved');
  };

  const updateSettings = (patch: Partial<UserSettings>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    saveSettings(next);
  };

  const handleClear = () => {
    if (confirmClear === 'profile') {
      clearProfile();
      setProfile({ ...loadProfile() });
      flash('Profile cleared');
    } else if (confirmClear === 'saved') {
      clearSavedSchemes();
      flash('Saved schemes cleared');
    } else if (confirmClear === 'history') {
      clearConversations();
      flash('Conversation history deleted');
    } else if (confirmClear === 'all') {
      clearAllPersonalData();
      setProfile({ ...loadProfile() });
      setSettings({ ...DEFAULT_SETTINGS });
      flash('All personal data cleared');
    }
    setConfirmClear(null);
  };

  const confirmConfig: Record<string, { title: string; body: string; cta: string }> = {
    profile: {
      title: 'Clear your profile?',
      body: 'Your language, state, age group, occupation and optional details will be erased from this browser.',
      cta: 'Clear profile',
    },
    saved: {
      title: 'Remove all saved schemes?',
      body: 'Every scheme in your saved list will be removed. This cannot be undone.',
      cta: 'Remove all',
    },
    history: {
      title: 'Delete conversation history?',
      body: 'All past conversations with SUNO will be deleted from this browser. This cannot be undone.',
      cta: 'Delete history',
    },
    all: {
      title: 'Clear all personal data?',
      body: 'Your profile, saved schemes, conversation history and settings will be erased from this browser. This cannot be undone.',
      cta: 'Clear everything',
    },
  };
  const activeConfirm = confirmClear ? confirmConfig[confirmClear] : null;

  return (
    <div className="relative min-h-screen bg-midnight text-ice-50 antialiased overflow-x-hidden">
      <Starfield className="opacity-40" />
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[130vw] sm:w-[90vw] max-w-5xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.12),transparent_62%)] blur-3xl pointer-events-none" />

      {/* top bar */}
      <header className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 pt-5">
        <div className="glass rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between">
          <button onClick={onExit} className="flex items-center gap-2 text-[13px] text-ice-300/70 hover:text-ice-50 transition-colors group">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">Back to dashboard</span>
            <span className="sm:hidden">Back</span>
          </button>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center">
              <User className="w-4 h-4 text-midnight-950" />
            </div>
            <span className="font-display text-lg tracking-wide text-ice-50 hidden sm:inline">Profile &amp; Settings</span>
          </div>
          <div className="w-[52px] sm:w-[130px]" />
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pb-24 pt-10">
        {/* saved flash */}
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
          {savedFlash && (
            <motion.p
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass rounded-full px-5 py-2.5 text-[12.5px] text-accent-teal flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              {savedFlash}
            </motion.p>
          )}
        </div>

        {/* privacy explainer */}
        <div className="rounded-2xl bg-accent-teal/[0.06] border border-accent-teal/20 px-5 py-4 flex items-start gap-3 mb-10">
          <ShieldCheck className="w-4 h-4 text-accent-teal shrink-0 mt-0.5" />
          <p className="text-[12.5px] leading-relaxed text-ice-200/75">{PRIVACY_NOTE}</p>
        </div>

        {/* ---------- PROFILE ---------- */}
        <SectionHeading icon={User} eyebrow="Profile" title="Your details" />
        <div className="glass rounded-3xl p-6 sm:p-7 space-y-6">
          <Field label="Name (optional)">
            <input
              value={profile.name}
              onChange={(e) => updateProfile({ name: e.target.value })}
              placeholder="What should SUNO call you?"
              className={inputCls}
            />
          </Field>

          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Preferred language">
              <select
                value={settings.language}
                onChange={(e) => updateSettings({ language: e.target.value })}
                className={selectCls}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>{l.native} ({l.label})</option>
                ))}
              </select>
            </Field>
            <Field label="State">
              <select
                value={profile.state}
                onChange={(e) => updateProfile({ state: e.target.value })}
                className={selectCls}
              >
                <option value="">Choose your state…</option>
                {STATES.filter((s) => s !== 'All India').map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Age group">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {AGE_GROUPS.map((g) => (
                <Chip key={g.value} active={profile.ageGroup === g.value} onClick={() => updateProfile({ ageGroup: g.value })}>
                  {g.label}
                </Chip>
              ))}
            </div>
          </Field>

          <Field label="Occupation">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {OCCUPATIONS.map((o) => (
                <Chip key={o.value} active={profile.occupation === o.value} onClick={() => updateProfile({ occupation: o.value })}>
                  {o.label}
                </Chip>
              ))}
            </div>
          </Field>

          {/* optional personalization */}
          <div className="pt-2 border-t border-ice-300/[0.07] space-y-5">
            <p className="text-[11px] uppercase tracking-wider2 text-ice-300/45 font-semibold">Optional — for better recommendations</p>
            <Field label="Do you live in a village or rural area?">
              <div className="grid grid-cols-3 gap-2.5">
                {YES_NO_LABELS.map((o) => (
                  <Chip key={o.value} active={profile.isRural === o.value} onClick={() => updateProfile({ isRural: o.value })}>
                    {o.label}
                  </Chip>
                ))}
              </div>
            </Field>
            <Field label="Does your family own farmland?">
              <div className="grid grid-cols-3 gap-2.5">
                {YES_NO_LABELS.map((o) => (
                  <Chip key={o.value} active={profile.ownsLand === o.value} onClick={() => updateProfile({ ownsLand: o.value })}>
                    {o.label}
                  </Chip>
                ))}
              </div>
            </Field>
            <Field label="Does your family own a pucca house?">
              <div className="grid grid-cols-3 gap-2.5">
                {YES_NO_LABELS.map((o) => (
                  <Chip key={o.value} active={profile.hasPuccaHouse === o.value} onClick={() => updateProfile({ hasPuccaHouse: o.value })}>
                    {o.label}
                  </Chip>
                ))}
              </div>
            </Field>
          </div>
        </div>

        {/* ---------- SETTINGS ---------- */}
        <div className="mt-14">
          <SectionHeading icon={Volume2} eyebrow="Settings" title="Voice & accessibility" />
          <div className="glass rounded-3xl p-6 sm:p-7 space-y-6">
            <Toggle
              icon={settings.voiceEnabled ? Volume2 : VolumeX}
              title="Spoken replies"
              desc="SUNO reads answers aloud in the voice assistant."
              active={settings.voiceEnabled}
              onChange={(v) => updateSettings({ voiceEnabled: v })}
            />
            <div>
              <p className="flex items-center gap-2 text-[14px] font-medium text-ice-50 mb-1">
                <Gauge className="w-4 h-4 text-accent-teal" />
                Speech speed
              </p>
              <p className="text-[12px] text-ice-300/50 font-light mb-3">
                Currently {settings.speechRate < 0.85 ? 'slow' : settings.speechRate > 1.1 ? 'fast' : 'normal'} — {settings.speechRate.toFixed(2)}×
              </p>
              <div className="flex gap-2.5">
                {[
                  { v: 0.75, label: 'Slow' },
                  { v: 0.98, label: 'Normal' },
                  { v: 1.25, label: 'Fast' },
                ].map((r) => (
                  <Chip key={r.v} active={Math.abs(settings.speechRate - r.v) < 0.05} onClick={() => updateSettings({ speechRate: r.v })}>
                    {r.label}
                  </Chip>
                ))}
              </div>
            </div>
            <Toggle
              icon={Eye}
              title="Reduce motion"
              desc="Calms background animations across the app."
              active={settings.reduceMotion}
              onChange={(v) => updateSettings({ reduceMotion: v })}
            />
            <Toggle
              icon={Contrast}
              title="High contrast"
              desc="Stronger text contrast for easier reading."
              active={settings.highContrast}
              onChange={(v) => updateSettings({ highContrast: v })}
            />
            <Toggle
              icon={Type}
              title="Larger text"
              desc="Increases text size across the app."
              active={settings.largerText}
              onChange={(v) => updateSettings({ largerText: v })}
            />
          </div>
        </div>

        {/* ---------- PRIVACY & DATA ---------- */}
        <div className="mt-14">
          <SectionHeading icon={ShieldCheck} eyebrow="Privacy" title="Your data, your control" />
          <div className="glass rounded-3xl p-6 sm:p-7">
            <p className="text-[13px] leading-relaxed text-ice-300/60 font-light mb-6">
              Everything below is stored only in this browser and never leaves your device. Clearing
              data is permanent — SUNO cannot recover it.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              <DangerButton icon={Trash2} label="Clear personal profile" onClick={() => setConfirmClear('profile')} />
              <DangerButton icon={Trash2} label="Remove all saved schemes" onClick={() => setConfirmClear('saved')} />
              <DangerButton icon={Trash2} label="Delete conversation history" onClick={() => setConfirmClear('history')} />
              <DangerButton icon={RotateCcw} label="Clear all personal data" onClick={() => setConfirmClear('all')} danger />
            </div>
          </div>
        </div>
      </main>

      {/* confirm dialog */}
      {activeConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-midnight-950/80 backdrop-blur-sm" onClick={() => setConfirmClear(null)} />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="relative glass rounded-3xl w-full max-w-md p-7"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-400/10 border border-rose-400/25 flex items-center justify-center mb-5">
              <AlertTriangle className="w-5 h-5 text-rose-300" />
            </div>
            <h3 className="font-display text-2xl tracking-tight text-ice-50">{activeConfirm.title}</h3>
            <p className="mt-3 text-[13.5px] leading-relaxed text-ice-300/60 font-light">{activeConfirm.body}</p>
            <div className="mt-7 flex gap-3">
              <button
                onClick={() => setConfirmClear(null)}
                className="flex-1 rounded-xl glass px-5 py-3 text-[13.5px] text-ice-100 hover:border-accent-teal/40 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleClear}
                className="flex-1 rounded-xl bg-rose-400/90 text-midnight-950 text-[13.5px] font-semibold px-5 py-3 hover:bg-rose-300 transition-colors"
              >
                {activeConfirm.cta}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// ---------- small pieces ----------

function SectionHeading({ icon: Icon, eyebrow, title }: { icon: typeof User; eyebrow: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-10 h-10 rounded-xl bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center shrink-0">
        <Icon className="w-4.5 h-4.5 text-accent-teal" />
      </div>
      <div>
        <p className="text-[10.5px] tracking-wider2 uppercase text-accent-cyan/70 font-semibold">{eyebrow}</p>
        <h2 className="font-display text-2xl tracking-tight text-ice-50 leading-tight">{title}</h2>
      </div>
    </div>
  );
}

const inputCls =
  'w-full rounded-xl border border-ice-300/12 bg-midnight-800 text-ice-100 text-[15px] px-4 py-3.5 placeholder:text-ice-300/35 outline-none focus:border-accent-teal/50 transition-colors';
const selectCls = inputCls + ' cursor-pointer';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[12px] uppercase tracking-wider2 text-ice-300/50 font-semibold mb-2 block">{label}</span>
      {children}
    </label>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-xl border px-4 py-2.5 text-[13px] font-medium transition-all duration-300',
        active
          ? 'border-accent-teal/50 bg-accent-teal/[0.1] text-ice-50'
          : 'border-ice-300/10 text-ice-300/60 hover:border-accent-teal/30 hover:text-ice-100',
      )}
    >
      {children}
    </button>
  );
}

function Toggle({ icon: Icon, title, desc, active, onChange }: {
  icon: typeof Volume2;
  title: string;
  desc: string;
  active: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <Icon className="w-4.5 h-4.5 text-accent-teal shrink-0 mt-0.5" />
        <div>
          <p className="text-[14px] font-medium text-ice-50">{title}</p>
          <p className="text-[12px] text-ice-300/50 font-light">{desc}</p>
        </div>
      </div>
      <button
        onClick={() => onChange(!active)}
        role="switch"
        aria-checked={active}
        aria-label={title}
        className={cn(
          'relative w-12 h-7 rounded-full transition-colors duration-300 shrink-0',
          active ? 'bg-accent-teal' : 'bg-ice-300/15',
        )}
      >
        <motion.span
          layout
          transition={{ duration: 0.25, ease: EASE }}
          className={cn(
            'absolute top-1 w-5 h-5 rounded-full bg-midnight-950 shadow',
            active ? 'left-6' : 'left-1',
          )}
        />
      </button>
    </div>
  );
}

function DangerButton({ icon: Icon, label, onClick, danger }: {
  icon: typeof Trash2;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-2.5 rounded-xl border px-4 py-3 text-[13px] transition-colors text-left',
        danger
          ? 'border-rose-400/30 text-rose-200 hover:bg-rose-400/[0.08]'
          : 'border-ice-300/12 text-ice-200/80 hover:border-amber-400/40 hover:text-ice-50',
      )}
    >
      <Icon className="w-4 h-4 shrink-0" />
      {label}
    </button>
  );
}
