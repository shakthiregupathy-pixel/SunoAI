import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, Search, Mic, Clock, Eye, MessageCircle, ClipboardCheck,
  Compass, FileText, Headset, Sparkles, ArrowRight, Send, User, Bookmark, CircleUserRound,
} from 'lucide-react';
import { MicButton } from '@/components/MicButton';
import { SchemeDetailView } from '@/components/SchemeDetailView';
import { Starfield } from '@/components/Starfield';
import { AccountMenu } from '@/components/auth/AccountMenu';
import { useAuth, firstNameOf } from '@/lib/auth';
import {
  CATEGORIES, RECENT_ACTIVITY,
  type ActivityItem,
} from '@/lib/demoData';
import { SCHEMES } from '@/lib/schemesData';
import type { SchemeRecord } from '@/lib/schemesData';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

type Phase = 'idle' | 'listening' | 'thinking' | 'answered';
type ActivityType = ActivityItem['type'];

const VOICE_PROMPTS = [
  'Find schemes for my family',
  'I need financial assistance',
  'Are there any schemes for farmers?',
  'Find pension schemes for me',
  'What education scholarships are available?',
];

const ACTIVITY_META: Record<ActivityType, { icon: typeof Clock; label: string }> = {
  question: { icon: Mic, label: 'Question' },
  viewed: { icon: Eye, label: 'Viewed scheme' },
  conversation: { icon: MessageCircle, label: 'Conversation' },
};

export function Dashboard({ onExit, onOpenAssistant, onOpenExplore, onOpenEligibility, onOpenProfile, onOpenSaved, onOpenMyProfile }: { onExit: () => void; onOpenAssistant: () => void; onOpenExplore: () => void; onOpenEligibility: () => void; onOpenProfile: () => void; onOpenSaved: () => void; onOpenMyProfile: (edit?: boolean) => void }) {
  const { user } = useAuth();
  const [phase, setPhase] = useState<Phase>('idle');
  const [selectedScheme, setSelectedScheme] = useState<SchemeRecord | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  const runVoice = () => {
    onOpenAssistant();
  };

  const pickPrompt = (prompt: string) => {
    setSearch(prompt);
    onOpenAssistant();
  };

  const filteredSchemes = activeCategory
    ? SCHEMES.filter((s) => s.categoryId === activeCategory)
    : SCHEMES.slice(0, 6);

  const schemesBySearch = search.trim()
    ? SCHEMES.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.categoryId.toLowerCase().includes(search.toLowerCase()) ||
          s.description.toLowerCase().includes(search.toLowerCase()),
      )
    : null;

  return (
    <div className="relative min-h-screen bg-midnight text-ice-50 antialiased overflow-x-hidden">
      <Starfield className="opacity-40" />
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[130vw] sm:w-[90vw] max-w-5xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.12),transparent_62%)] blur-3xl pointer-events-none" />

      {/* top bar */}
      <header className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 pt-5">
        <div className="glass rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between">
          <button
            onClick={onExit}
            className="flex items-center gap-2 text-[13px] text-ice-300/70 hover:text-ice-50 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">Back to home</span>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-midnight-950" />
            </div>
            <span className="font-display text-lg tracking-wide text-ice-50 hidden sm:inline">
              SUNO <span className="text-accent-teal">AI</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSaved}
              className="w-9 h-9 rounded-full bg-ice-300/10 border border-ice-300/15 flex items-center justify-center text-ice-300/70 hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors"
              aria-label="Saved schemes"
            >
              <Bookmark className="w-4 h-4" />
            </button>
            <AccountMenu onOpenSaved={onOpenSaved} />
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {/* WELCOME + MIC */}
        <section className="pt-12 sm:pt-16 pb-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-[11px] tracking-wider2 uppercase text-accent-cyan/80 font-semibold mb-4"
          >
            Your dashboard
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tightest text-ice-50 max-w-3xl mx-auto"
          >
            Hello, {firstNameOf(user?.fullName ?? '')}! What support are you <span className="text-gradient italic">looking for today?</span>
          </motion.h1>

          <div className="mt-12 sm:mt-14 flex justify-center">
            <MicButton phase={phase} onToggle={runVoice} />
          </div>

          {/* voice prompt suggestions */}
          <div className="mt-10 max-w-3xl mx-auto">
            <p className="text-[11px] tracking-wider2 uppercase text-ice-300/40 font-semibold mb-4">Or try saying</p>
            <div className="flex flex-wrap gap-2.5 justify-center">
              {VOICE_PROMPTS.map((p, i) => (
                <motion.button
                  key={p}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: EASE }}
                  onClick={() => pickPrompt(p)}
                  className="group inline-flex items-center gap-2 rounded-full glass px-4 py-2.5 text-[13px] text-ice-200/85 hover:border-accent-teal/40 hover:text-ice-50 transition-colors duration-300"
                >
                  <Mic className="w-3.5 h-3.5 text-accent-teal shrink-0" />
                  {p}
                </motion.button>
              ))}
            </div>
          </div>

          {/* search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
            className="mt-10 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-3 rounded-2xl glass px-5 py-3.5 focus-within:border-accent-teal/40 transition-colors">
              <Search className="w-5 h-5 text-ice-300/50 shrink-0" />
              <input
                ref={searchRef}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type a question or search for schemes…"
                className="flex-1 bg-transparent text-[15px] text-ice-50 placeholder:text-ice-300/40 outline-none"
              />
              <button
                onClick={() => pickPrompt(search || 'Show me available schemes')}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center shrink-0 hover:shadow-[0_0_24px_rgba(41,121,255,0.5)] transition-shadow"
                aria-label="Send"
              >
                <Send className="w-4 h-4 text-midnight-950" />
              </button>
            </div>
          </motion.div>
        </section>

        {/* SEARCH RESULTS */}
        <AnimatePresence>
          {schemesBySearch && (
            <motion.section
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="pt-4 pb-2">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg sm:text-xl font-semibold text-ice-50">
                    Results for “{search}”
                  </h2>
                  <button
                    onClick={() => setSearch('')}
                    className="text-[12.5px] text-accent-teal hover:text-ice-50 transition-colors"
                  >
                    Clear
                  </button>
                </div>
                {schemesBySearch.length > 0 ? (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {schemesBySearch.map((s) => (
                      <SchemeCard key={s.id} scheme={s} onOpen={() => setSelectedScheme(s)} />
                    ))}
                  </div>
                ) : (
                  <div className="glass rounded-2xl p-8 text-center">
                    <p className="text-[14px] text-ice-300/60">No schemes matched. Try rephrasing, or speak your question to SUNO.</p>
                  </div>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* CATEGORIES */}
        <section className="pt-10">
          <SectionLabel eyebrow="Browse" title="Scheme categories" />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 mt-6">
            {CATEGORIES.map((c, i) => {
              const active = activeCategory === c.id;
              return (
                <motion.button
                  key={c.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: (i % 4) * 0.08, ease: EASE }}
                  onClick={() => setActiveCategory(active ? null : c.id)}
                  className={cn(
                    'group relative rounded-2xl border p-4 sm:p-5 overflow-hidden transition-all duration-400 flex flex-col items-center text-center gap-3',
                    active
                      ? 'border-accent-teal/50 bg-accent-teal/[0.07] shadow-[0_0_28px_rgba(41,121,255,0.15)]'
                      : 'border-ice-300/[0.09] bg-ice-300/[0.03] hover:border-accent-teal/30 hover:-translate-y-1',
                  )}
                >
                  <div
                    className="absolute -top-10 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ background: `radial-gradient(circle, ${c.glow}, transparent 70%)` }}
                  />
                  <div className={cn('relative w-11 h-11 rounded-xl bg-gradient-to-br p-[1.5px]', c.accent)}>
                    <div className="w-full h-full rounded-xl bg-midnight-800 flex items-center justify-center">
                      <c.icon className="w-5 h-5 text-accent-teal" strokeWidth={1.7} />
                    </div>
                  </div>
                  <div>
                    <p className="text-[13px] sm:text-[13.5px] font-semibold text-ice-50 leading-tight">{c.name}</p>
                    <p className="mt-1 text-[10.5px] text-ice-300/45 font-light">{c.count}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* RECOMMENDED + SIDEBAR */}
        <div className="mt-14 grid lg:grid-cols-[1.6fr_1fr] gap-8">
          {/* recommended schemes */}
          <section>
            <SectionLabel
              eyebrow="For you"
              title={activeCategory ? `${CATEGORIES.find((c) => c.id === activeCategory)?.name} schemes` : 'Recommended schemes'}
              action={
                activeCategory ? (
                  <button onClick={() => setActiveCategory(null)} className="text-[12.5px] text-accent-teal hover:text-ice-50 transition-colors">
                    Show all
                  </button>
                ) : undefined
              }
            />
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              {filteredSchemes.length > 0 ? (
                filteredSchemes.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
                  >
                    <SchemeCard scheme={s} onOpen={() => setSelectedScheme(s)} />
                  </motion.div>
                ))
              ) : (
                <div className="glass rounded-2xl p-8 text-center sm:col-span-2">
                  <p className="text-[14px] text-ice-300/60">No recommended schemes in this category yet. Try another category or speak to SUNO.</p>
                </div>
              )}
            </div>
          </section>

          {/* sidebar: quick actions + recent activity */}
          <aside className="space-y-8">
            <section>
              <SectionLabel eyebrow="Shortcuts" title="Quick actions" />
              <div className="grid grid-cols-2 gap-3 mt-6">
                {[
                  { id: 'eligibility', icon: ClipboardCheck, label: 'Check my eligibility', detail: 'See what you qualify for', action: onOpenEligibility },
                  { id: 'find', icon: Compass, label: 'Find schemes', detail: 'Browse by category', action: onOpenExplore },
                  { id: 'saved', icon: Bookmark, label: 'Saved schemes', detail: 'Your bookmarked list', action: onOpenSaved },
                  { id: 'profile', icon: User, label: 'Profile & settings', detail: 'Language, voice, privacy', action: onOpenProfile },
                  { id: 'account', icon: CircleUserRound, label: 'My account', detail: 'Name, email, avatar', action: () => onOpenMyProfile(false) },
                ].map((a, i) => (
                  <motion.button
                    key={a.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                    onClick={a.action}
                    className="group glass rounded-2xl p-4 text-left hover:border-accent-cyan/40 transition-colors duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center mb-3 group-hover:bg-accent-cyan/15 transition-colors">
                      <a.icon className="w-5 h-5 text-accent-cyan" strokeWidth={1.7} />
                    </div>
                    <p className="text-[13px] font-semibold text-ice-50 leading-tight">{a.label}</p>
                    <p className="mt-1 text-[11px] text-ice-300/45 font-light">{a.detail}</p>
                  </motion.button>
                ))}
              </div>
            </section>

            <section>
              <SectionLabel eyebrow="History" title="Recent activity" />
              <div className="mt-6 space-y-2.5">
                {RECENT_ACTIVITY.map((item, i) => {
                  const meta = ACTIVITY_META[item.type];
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                      onClick={() => {
                        const scheme = item.schemeId ? SCHEMES.find((s) => s.id === item.schemeId) : null;
                        if (scheme) setSelectedScheme(scheme);
                      }}
                      className="group w-full text-left glass rounded-2xl p-4 flex items-start gap-3.5 hover:border-accent-teal/40 transition-colors duration-300"
                    >
                      <div className="w-9 h-9 rounded-xl bg-ice-300/[0.06] flex items-center justify-center shrink-0">
                        <meta.icon className="w-4 h-4 text-accent-cyan" strokeWidth={1.7} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] text-ice-100/90 leading-snug truncate">{item.title}</p>
                        <p className="mt-0.5 text-[11.5px] text-ice-300/50 font-light">{item.detail}</p>
                        <p className="mt-1.5 text-[10.5px] text-ice-300/35">{item.time}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-ice-300/30 group-hover:text-accent-teal group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
                    </motion.button>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>
      </main>

      <SchemeDetailView scheme={selectedScheme} onClose={() => setSelectedScheme(null)} />
    </div>
  );
}

function SectionLabel({ eyebrow, title, action }: { eyebrow: string; title: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-end justify-between">
      <div>
        <p className="text-[11px] tracking-wider2 uppercase text-accent-cyan/70 font-semibold mb-1.5">{eyebrow}</p>
        <h2 className="font-display text-2xl sm:text-3xl tracking-tight text-ice-50">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function SchemeCard({ scheme, onOpen }: { scheme: SchemeRecord; onOpen: () => void }) {
  return (
    <div className="group relative rounded-2xl border border-ice-300/[0.09] bg-ice-300/[0.03] p-5 sm:p-6 overflow-hidden hover:border-accent-teal/30 transition-all duration-400 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-teal/10 border border-accent-teal/20 px-3 py-1 text-[11px] text-accent-teal">
          {scheme.categoryId}
        </span>
        <span className="text-[11px] text-ice-300/40">{scheme.lastVerified}</span>
      </div>
      <h3 className="text-[16px] font-semibold text-ice-50 leading-tight">{scheme.name}</h3>
      <p className="mt-2.5 text-[13px] leading-relaxed text-ice-300/55 font-light flex-1">{scheme.description}</p>
      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-[11px] text-ice-300/40">{scheme.level === 'central' ? 'Central scheme' : `${scheme.state} scheme`}</span>
        <button
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 text-[12.5px] font-semibold px-4 py-2 transition-transform duration-300 hover:scale-[1.04] active:scale-95"
        >
          View Details
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
