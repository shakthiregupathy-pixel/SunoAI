import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, Search, X, SlidersHorizontal, Sparkles, Landmark, MapPin,
  Users, ChevronDown, RotateCcw,
} from 'lucide-react';
import {
  EXPLORE_CATEGORIES, STATES, BENEFICIARY_TYPES, SAMPLE_DATA_NOTICE,
  searchSchemes, filterSchemes, type SchemeRecord, type ExploreFilters,
} from '@/lib/schemesData';
import { SchemeDetailView } from '@/components/SchemeDetailView';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const EXAMPLE_QUERIES = [
  'I am a college student looking for a scholarship.',
  'I am a farmer looking for financial support.',
  'I need a pension scheme for my parents.',
];

const EMPTY_FILTERS: ExploreFilters = {
  level: 'all',
  category: null,
  state: null,
  beneficiary: null,
};

export function ExploreSchemes({ onExit }: { onExit: () => void }) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<ExploreFilters>(EMPTY_FILTERS);
  const [selected, setSelected] = useState<SchemeRecord | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    // If the user typed a natural-language query, use scored search;
    // otherwise use the structured filters. Combine when both are set.
    if (query.trim()) {
      const scored = searchSchemes(query);
      return scored
        .map(({ scheme }) => scheme)
        .filter((s) => passesFilters(s, filters));
    }
    return filterSchemes(filters);
  }, [query, filters]);

  const activeFilterCount =
    (filters.level !== 'all' ? 1 : 0) +
    (filters.category ? 1 : 0) +
    (filters.state && filters.state !== 'All India' ? 1 : 0) +
    (filters.beneficiary ? 1 : 0);

  const isFiltering = query.trim() !== '' || activeFilterCount > 0;

  return (
    <div className="relative min-h-screen bg-midnight text-ice-50 antialiased overflow-x-hidden">
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[130vw] sm:w-[90vw] max-w-5xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.12),transparent_62%)] blur-3xl pointer-events-none" />

      {/* top bar */}
      <header className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 pt-5">
        <div className="glass rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between">
          <button
            onClick={onExit}
            className="flex items-center gap-2 text-[13px] text-ice-300/70 hover:text-ice-50 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">Back to dashboard</span>
            <span className="sm:hidden">Back</span>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-midnight-950" />
            </div>
            <span className="font-display text-lg tracking-wide text-ice-50 hidden sm:inline">
              SUNO <span className="text-accent-teal">AI</span>
            </span>
          </div>
          <div className="w-[72px] sm:w-[104px]" />
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {/* heading */}
        <section className="pt-12 sm:pt-16 pb-8 text-center">
          <p className="text-[11px] tracking-wider2 uppercase text-accent-cyan/80 font-semibold mb-4">Explore schemes</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tightest text-ice-50">
            Find the schemes <span className="text-gradient italic">meant for you.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ice-300/60 font-light max-w-2xl mx-auto leading-relaxed">
            Ask in your own words, or filter by category, state and beneficiary type.
          </p>
        </section>

        {/* search */}
        <section className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 rounded-2xl glass px-5 py-4 focus-within:border-accent-teal/40 transition-colors">
            <Search className="w-5 h-5 text-ice-300/50 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. I am a farmer looking for financial support"
              className="flex-1 bg-transparent text-[15px] text-ice-50 placeholder:text-ice-300/40 outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="w-8 h-8 rounded-lg bg-ice-300/[0.06] flex items-center justify-center text-ice-300/60 hover:text-ice-50 transition-colors shrink-0"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* example queries */}
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {EXAMPLE_QUERIES.map((ex) => (
              <button
                key={ex}
                onClick={() => setQuery(ex)}
                className="rounded-full glass px-4 py-2 text-[12px] text-ice-300/70 hover:text-ice-50 hover:border-accent-teal/40 transition-colors"
              >
                {ex}
              </button>
            ))}
          </div>
        </section>

        {/* category chips */}
        <section className="mt-10">
          <div className="flex gap-2.5 overflow-x-auto pb-2 mask-fade-x -mx-4 px-4 sm:flex-wrap sm:justify-center sm:overflow-visible">
            <CategoryChip
              label="All categories"
              icon={null}
              active={filters.category === null}
              onClick={() => setFilters((f) => ({ ...f, category: null }))}
            />
            {EXPLORE_CATEGORIES.map((c) => (
              <CategoryChip
                key={c.id}
                label={c.name}
                icon={<c.icon className="w-4 h-4" />}
                active={filters.category === c.id}
                onClick={() => setFilters((f) => ({ ...f, category: f.category === c.id ? null : c.id }))}
              />
            ))}
          </div>
        </section>

        {/* filter row */}
        <section className="mt-6">
          <button
            onClick={() => setShowFilters((v) => !v)}
            className="inline-flex items-center gap-2.5 glass rounded-full px-5 py-2.5 text-[13px] text-ice-100 hover:border-accent-teal/40 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4 text-accent-teal" />
            Filters
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-accent-teal text-midnight-950 text-[10.5px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
            <ChevronDown className={cn('w-4 h-4 transition-transform', showFilters && 'rotate-180')} />
          </button>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="glass rounded-2xl p-5 sm:p-6 mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* level */}
                  <FilterGroup label="Government level">
                    <FilterOption
                      label="All"
                      active={filters.level === 'all'}
                      onClick={() => setFilters((f) => ({ ...f, level: 'all' }))}
                    />
                    <FilterOption
                      label="Central Government"
                      active={filters.level === 'central'}
                      onClick={() => setFilters((f) => ({ ...f, level: 'central' }))}
                    />
                    <FilterOption
                      label="State Government"
                      active={filters.level === 'state'}
                      onClick={() => setFilters((f) => ({ ...f, level: 'state' }))}
                    />
                  </FilterGroup>

                  {/* state */}
                  <FilterGroup label="State">
                    <FilterSelect
                      value={filters.state ?? 'All India'}
                      options={STATES}
                      onChange={(v) => setFilters((f) => ({ ...f, state: v === 'All India' ? null : v }))}
                    />
                  </FilterGroup>

                  {/* beneficiary */}
                  <FilterGroup label="Beneficiary type">
                    <FilterSelect
                      value={filters.beneficiary ?? ''}
                      options={['', ...BENEFICIARY_TYPES]}
                      onChange={(v) => setFilters((f) => ({ ...f, beneficiary: v || null }))}
                    />
                  </FilterGroup>

                  {/* reset */}
                  <div className="flex items-end">
                    <button
                      onClick={() => { setFilters(EMPTY_FILTERS); setQuery(''); }}
                      className="inline-flex items-center gap-2 rounded-xl border border-ice-300/15 px-4 py-2.5 text-[12.5px] text-ice-300/70 hover:text-ice-50 hover:border-accent-teal/40 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset all
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* results meta */}
        <div className="mt-8 flex items-center justify-between flex-wrap gap-3">
          <p className="text-[13px] text-ice-300/55">
            {results.length === 0
              ? 'No matching schemes'
              : `${results.length} ${results.length === 1 ? 'scheme' : 'schemes'} found`}
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/[0.08] border border-amber-400/20 px-3 py-1 text-[10.5px] text-amber-200/70">
            <Sparkles className="w-3 h-3" />
            Sample data — verify before applying
          </span>
        </div>

        {/* results grid */}
        {results.length > 0 ? (
          <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {results.map((s, i) => (
              <SchemeCard key={s.id} scheme={s} index={i} onOpen={() => setSelected(s)} />
            ))}
          </div>
        ) : (
          <EmptyState onReset={() => { setFilters(EMPTY_FILTERS); setQuery(''); }} onAskSuno={onExit} />
        )}

        <p className="mt-10 text-center text-[11.5px] text-ice-300/35 max-w-2xl mx-auto leading-relaxed">
          {SAMPLE_DATA_NOTICE}
        </p>
      </main>

      <SchemeDetailView scheme={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

function passesFilters(s: SchemeRecord, filters: ExploreFilters): boolean {
  if (filters.level !== 'all' && s.level !== filters.level) return false;
  if (filters.category && s.categoryId !== filters.category) return false;
  if (filters.state && filters.state !== 'All India' && s.state !== filters.state) return false;
  if (filters.beneficiary) {
    const b = s.beneficiaries.toLowerCase();
    const t = filters.beneficiary.toLowerCase();
    const singular = t.endsWith('s') ? t.slice(0, -1) : t;
    if (!(b.includes(singular) || b.includes(t))) return false;
  }
  return true;
}

function CategoryChip({
  label, icon, active, onClick,
}: {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[12.5px] border transition-all duration-300 shrink-0 whitespace-nowrap',
        active
          ? 'bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 font-semibold border-transparent shadow-[0_0_24px_rgba(41,121,255,0.3)]'
          : 'glass text-ice-200/80 hover:text-ice-50 hover:border-accent-teal/40',
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wider2 text-ice-300/50 font-semibold mb-2.5">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function FilterOption({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-xl px-3.5 py-2 text-[12.5px] border transition-colors',
        active
          ? 'bg-accent-teal/15 border-accent-teal/40 text-ice-50'
          : 'border-ice-300/10 text-ice-300/60 hover:text-ice-50 hover:border-accent-teal/30',
      )}
    >
      {label}
    </button>
  );
}

function FilterSelect({
  value, options, onChange,
}: {
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-ice-300/12 bg-midnight-800 text-ice-100 text-[13px] px-3.5 py-2.5 outline-none focus:border-accent-teal/40 transition-colors appearance-none cursor-pointer"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o === '' ? 'Any beneficiary' : o}
        </option>
      ))}
    </select>
  );
}

function SchemeCard({ scheme, index, onOpen }: { scheme: SchemeRecord; index: number; onOpen: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: EASE }}
      onClick={onOpen}
      className="group relative text-left rounded-2xl border border-ice-300/[0.09] bg-ice-300/[0.03] p-6 overflow-hidden hover:border-accent-teal/30 hover:-translate-y-1 transition-all duration-400 flex flex-col"
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] border',
            scheme.level === 'central'
              ? 'bg-accent-blue/10 border-accent-blue/25 text-accent-cyan'
              : 'bg-accent-teal/10 border-accent-teal/25 text-accent-teal',
          )}
        >
          <Landmark className="w-3 h-3" />
          {scheme.level === 'central' ? 'Central' : scheme.state}
        </span>
        <span className="text-[10.5px] text-ice-300/40">{scheme.lastVerified}</span>
      </div>

      <h3 className="text-[16px] font-semibold text-ice-50 leading-snug">{scheme.name}</h3>
      <p className="mt-1.5 text-[11.5px] text-ice-300/45">{scheme.department}</p>

      <p className="mt-3 text-[13px] leading-relaxed text-ice-300/60 font-light flex-1">
        {scheme.description}
      </p>

      <div className="mt-4 rounded-xl bg-accent-teal/[0.06] border border-accent-teal/15 px-3.5 py-2.5">
        <p className="text-[10.5px] uppercase tracking-wider text-accent-cyan/80 font-semibold mb-0.5">Benefit</p>
        <p className="text-[12.5px] text-ice-100/85">{scheme.benefit}</p>
      </div>

      <div className="mt-3.5 space-y-1.5 text-[11.5px] text-ice-300/50">
        <p className="flex items-center gap-2">
          <Users className="w-3.5 h-3.5 text-ice-300/40 shrink-0" />
          {scheme.beneficiaries}
        </p>
        <p className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-ice-300/40 shrink-0" />
          {scheme.state} · {scheme.level === 'central' ? 'Central scheme' : 'State scheme'}
        </p>
      </div>

      <span className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-accent-teal/30 text-accent-teal text-[13px] font-semibold py-2.5 group-hover:bg-accent-teal group-hover:text-midnight-950 transition-colors duration-300">
        View Details
      </span>
    </motion.button>
  );
}

function EmptyState({ onReset, onAskSuno }: { onReset: () => void; onAskSuno: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="mt-8 glass rounded-3xl p-10 sm:p-14 text-center"
    >
      <div className="w-16 h-16 rounded-2xl bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center mx-auto mb-6">
        <Search className="w-7 h-7 text-accent-teal" strokeWidth={1.6} />
      </div>
      <h3 className="font-display text-2xl sm:text-3xl tracking-tight text-ice-50">No schemes matched</h3>
      <p className="mt-3 text-[14px] text-ice-300/55 font-light max-w-md mx-auto leading-relaxed">
        Try a shorter phrase, a different category, or clear the filters. You can also describe your
        situation to SUNO in the voice assistant and it will find the right scheme.
      </p>
      <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-[13px] text-ice-100 hover:border-accent-teal/40 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset search & filters
        </button>
        <a
          href="#top"
          onClick={(e) => { e.preventDefault(); onAskSuno(); }}
          className="text-[13px] text-accent-teal hover:text-ice-50 transition-colors"
        >
          Ask SUNO instead
        </a>
      </div>
    </motion.div>
  );
}
