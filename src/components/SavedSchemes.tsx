import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Bookmark, X, MapPin, Users, Landmark, ArrowRight, Search,
} from 'lucide-react';
import { SchemeDetailView } from '@/components/SchemeDetailView';
import { Starfield } from '@/components/Starfield';
import { SCHEMES, type SchemeRecord } from '@/lib/schemesData';
import { loadSavedSchemes, unsaveScheme, type SavedScheme } from '@/lib/storage';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

export function SavedSchemes({ onExit }: { onExit: () => void }) {
  // reload from storage whenever removal happens
  const [savedList, setSavedList] = useState<SavedScheme[]>(() => loadSavedSchemes());
  const [selected, setSelected] = useState<SchemeRecord | null>(null);
  const [search, setSearch] = useState('');

  const savedSchemes = useMemo(() => {
    const records = savedList
      .map((s) => SCHEMES.find((sc) => sc.id === s.id))
      .filter((s): s is SchemeRecord => Boolean(s));
    if (!search.trim()) return records;
    const q = search.toLowerCase();
    return records.filter(
      (s) => s.name.toLowerCase().includes(q) || s.categoryId.includes(q) || s.description.toLowerCase().includes(q),
    );
  }, [savedList, search]);

  const remove = (id: string) => {
    unsaveScheme(id);
    setSavedList((l) => l.filter((s) => s.id !== id));
  };

  return (
    <div className="relative min-h-screen bg-midnight text-ice-50 antialiased overflow-x-hidden">
      <Starfield className="opacity-40" />
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[130vw] sm:w-[90vw] max-w-5xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.12),transparent_62%)] blur-3xl pointer-events-none" />

      <header className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 pt-5">
        <div className="glass rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between">
          <button onClick={onExit} className="flex items-center gap-2 text-[13px] text-ice-300/70 hover:text-ice-50 transition-colors group">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">Back to dashboard</span>
            <span className="sm:hidden">Back</span>
          </button>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center">
              <Bookmark className="w-4 h-4 text-midnight-950" />
            </div>
            <span className="font-display text-lg tracking-wide text-ice-50 hidden sm:inline">Saved schemes</span>
          </div>
          <div className="w-[52px] sm:w-[130px]" />
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pb-24 pt-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tightest text-ice-50">Your saved schemes</h1>
          <p className="mt-2 text-[13.5px] text-ice-300/55 font-light">
            {savedList.length === 0
              ? 'You have not saved any schemes yet.'
              : `${savedList.length} ${savedList.length === 1 ? 'scheme' : 'schemes'} saved on this device.`}
          </p>
        </motion.div>

        {savedList.length > 0 && (
          <div className="mt-8 flex items-center gap-3 rounded-2xl glass px-5 py-3.5 focus-within:border-accent-cyan/40 transition-colors">
            <Search className="w-5 h-5 text-ice-300/50 shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your saved schemes…"
              className="flex-1 bg-transparent text-[15px] text-ice-50 placeholder:text-ice-300/40 outline-none"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="w-8 h-8 rounded-lg bg-ice-300/[0.06] flex items-center justify-center text-ice-300/60 hover:text-ice-50 transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {savedSchemes.length > 0 ? (
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <AnimatePresence>
              {savedSchemes.map((s, i) => (
                <motion.div
                  key={s.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: i * 0.06, ease: EASE }}
                  className="group relative rounded-2xl border border-ice-300/[0.09] bg-ice-300/[0.03] p-5 hover:border-accent-cyan/30 transition-colors"
                >
                  <button
                    onClick={() => remove(s.id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-ice-300/[0.06] flex items-center justify-center text-ice-300/50 hover:text-rose-300 hover:bg-rose-400/10 transition-colors"
                    aria-label={`Remove ${s.name} from saved`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2 mb-3 pr-10">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-teal/10 border border-accent-teal/20 px-2.5 py-0.5 text-[10.5px] text-accent-teal">
                      {s.categoryId}
                    </span>
                  </div>
                  <button onClick={() => setSelected(s)} className="text-left w-full">
                    <h3 className="text-[15.5px] font-semibold text-ice-50 leading-snug group-hover:text-accent-cyan transition-colors">{s.name}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-ice-300/55 font-light line-clamp-2">{s.description}</p>
                    <div className="mt-3 space-y-1 text-[11px] text-ice-300/45">
                      <p className="flex items-center gap-1.5"><MapPin className="w-3 h-3 shrink-0" />{s.state}</p>
                      <p className="flex items-center gap-1.5"><Landmark className="w-3 h-3 shrink-0" />{s.level === 'central' ? 'Central scheme' : 'State scheme'}</p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent-cyan">
                      View details <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mt-10 glass rounded-3xl p-10 sm:p-14 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center mx-auto mb-6">
              <Bookmark className="w-7 h-7 text-accent-cyan" strokeWidth={1.6} />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl tracking-tight text-ice-50">
              {search ? 'Nothing matches that search' : 'No saved schemes yet'}
            </h3>
            <p className="mt-3 text-[14px] text-ice-300/55 font-light max-w-md mx-auto leading-relaxed">
              {search
                ? 'Try a different word, or clear the search to see everything you have saved.'
                : 'When you find a scheme that fits, tap Save in its details. It will wait for you here — even after a refresh.'}
            </p>
            {search && (
              <button
                onClick={() => setSearch('')}
                className="mt-7 rounded-full glass px-5 py-2.5 text-[13px] text-ice-100 hover:border-accent-cyan/40 transition-colors"
              >
                Clear search
              </button>
            )}
          </motion.div>
        )}
      </main>

      <SchemeDetailView scheme={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
