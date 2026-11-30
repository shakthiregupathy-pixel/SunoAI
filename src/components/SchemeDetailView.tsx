import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
  X, Landmark, MapPin, Users, FileText, ClipboardList, Globe, ShieldCheck,
  CalendarCheck2, ExternalLink, BadgeCheck, Info, Bookmark, Check,
} from 'lucide-react';
import { isSchemeSaved, saveScheme, unsaveScheme } from '@/lib/storage';
import { SAMPLE_DATA_NOTICE, type SchemeRecord, type VerificationStatus } from '@/lib/schemesData';
import { EXPLORE_CATEGORIES } from '@/lib/schemesData';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

export function SchemeDetailView({ scheme, onClose }: { scheme: SchemeRecord | null; onClose: () => void }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (scheme) setSaved(isSchemeSaved(scheme.id));
  }, [scheme]);

  const toggleSave = () => {
    if (!scheme) return;
    if (saved) {
      unsaveScheme(scheme.id);
      setSaved(false);
    } else {
      saveScheme(scheme.id);
      setSaved(true);
    }
  };

  return (
    <AnimatePresence>
      {scheme && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center p-4 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="fixed inset-0 bg-midnight-950/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative my-8 glass rounded-3xl w-full max-w-2xl shadow-[0_30px_80px_rgba(3,7,18,0.6)]"
          >
            {/* header */}
            <div className="sticky top-0 z-10 glass rounded-t-3xl px-6 sm:px-8 pt-6 pb-5 border-b border-ice-300/[0.08]">
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  onClick={toggleSave}
                  className={cn(
                    'h-10 px-3.5 rounded-full flex items-center gap-1.5 text-[12px] font-semibold transition-colors border',
                    saved
                      ? 'bg-accent-teal/15 border-accent-teal/40 text-accent-teal'
                      : 'bg-ice-300/[0.06] border-transparent text-ice-300/70 hover:text-ice-50 hover:bg-ice-300/[0.1]',
                  )}
                  aria-label={saved ? 'Remove from saved schemes' : 'Save this scheme'}
                >
                  {saved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  {saved ? 'Saved' : 'Save'}
                </button>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-ice-300/[0.06] flex items-center justify-center text-ice-300/70 hover:text-ice-50 hover:bg-ice-300/[0.1] transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-teal/10 border border-accent-teal/25 px-3 py-1 text-[11px] text-accent-teal">
                {EXPLORE_CATEGORIES.find((c) => c.id === scheme.categoryId)?.name ?? scheme.categoryId}
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl tracking-tight text-ice-50 leading-tight pr-10">
                {scheme.name}
              </h2>
              <p className="mt-2 text-[13px] text-ice-300/55 flex items-center gap-2">
                <Landmark className="w-3.5 h-3.5 shrink-0" />
                {scheme.department}
              </p>
            </div>

            <div className="px-6 sm:px-8 py-6 space-y-7">
              {/* meta chips */}
              <div className="grid sm:grid-cols-3 gap-3">
                <MetaChip icon={Landmark} label="Level" value={scheme.level === 'central' ? 'Central Government' : 'State Government'} />
                <MetaChip icon={MapPin} label="State" value={scheme.state} />
                <MetaChip icon={Users} label="Beneficiaries" value={scheme.beneficiaries} />
              </div>

              <Section icon={Info} title="Overview">
                <p className="text-[14px] leading-relaxed text-ice-200/80 font-light">{scheme.description}</p>
                <div className="mt-3 rounded-xl bg-accent-teal/[0.07] border border-accent-teal/20 px-4 py-3">
                  <p className="text-[10.5px] uppercase tracking-wider2 text-accent-cyan font-semibold mb-1">Main benefit</p>
                  <p className="text-[13.5px] text-ice-100/90">{scheme.benefit}</p>
                </div>
              </Section>

              <Section icon={BadgeCheck} title="Eligibility requirements">
                <p className="text-[14px] leading-relaxed text-ice-200/80 font-light">{scheme.eligibilitySummary}</p>
              </Section>

              <Section icon={FileText} title="Documents required">
                <div className="flex flex-wrap gap-2">
                  {scheme.documents.map((d) => (
                    <span
                      key={d}
                      className="rounded-lg bg-ice-300/[0.06] border border-ice-300/10 px-3 py-1.5 text-[12.5px] text-ice-200/80"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </Section>

              <Section icon={ClipboardList} title="Application process">
                <ol className="space-y-3">
                  {scheme.applicationProcess.map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-lg bg-accent-teal/12 border border-accent-teal/25 text-[11px] font-semibold text-accent-teal flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-[13.5px] leading-relaxed text-ice-200/75 font-light">{step}</span>
                    </li>
                  ))}
                </ol>
              </Section>

              <Section icon={ExternalLink} title="Apply / official link">
                <a
                  href={scheme.officialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 text-[13.5px] font-semibold px-5 py-3 transition-transform hover:scale-[1.02] active:scale-95"
                >
                  <Globe className="w-4 h-4" />
                  Official portal
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Section>

              {/* source & verification */}
              <div className="rounded-2xl bg-ice-300/[0.03] border border-ice-300/[0.08] p-5 space-y-2.5">
                <VerificationBadge status={scheme.verificationStatus} />
                <p className="flex items-start gap-2.5 text-[12.5px] text-ice-300/60">
                  <ShieldCheck className="w-4 h-4 text-accent-teal shrink-0 mt-0.5" />
                  <span>
                    Source: <span className="text-ice-100/80">{scheme.source}</span>
                  </span>
                </p>
                <a
                  href={scheme.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-[12.5px] text-accent-cyan hover:text-accent-teal transition-colors"
                >
                  <ExternalLink className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="underline underline-offset-2">{scheme.sourceUrl}</span>
                </a>
                <p className="flex items-start gap-2.5 text-[12.5px] text-ice-300/60">
                  <CalendarCheck2 className="w-4 h-4 text-accent-teal shrink-0 mt-0.5" />
                  <span>
                    Last verified: <span className="text-ice-100/80">{scheme.lastVerified}</span>
                  </span>
                </p>
                <p className="pt-2 border-t border-ice-300/[0.06] text-[11.5px] text-amber-200/60 leading-relaxed">
                  {SAMPLE_DATA_NOTICE}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MetaChip({ icon: Icon, label, value }: { icon: typeof Landmark; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-ice-300/[0.04] border border-ice-300/[0.08] px-4 py-3">
      <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider2 text-ice-300/45 font-semibold mb-1">
        <Icon className="w-3 h-3" />
        {label}
      </p>
      <p className="text-[12.5px] text-ice-100/85 leading-snug">{value}</p>
    </div>
  );
}

function VerificationBadge({ status }: { status: VerificationStatus }) {
  const isOfficial = status === 'official-source';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold',
        isOfficial
          ? 'bg-emerald-400/10 border-emerald-400/25 text-emerald-300'
          : 'bg-amber-400/10 border-amber-400/25 text-amber-300',
      )}
    >
      <BadgeCheck className="w-3.5 h-3.5" />
      {isOfficial ? 'Verified from official source' : 'Needs verification — sample data'}
    </span>
  );
}

function Section({ icon: Icon, title, children }: { icon: typeof Info; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2.5 mb-3">
        <div className="w-8 h-8 rounded-lg bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center">
          <Icon className="w-4 h-4 text-accent-teal" />
        </div>
        <h3 className="text-[15px] font-semibold text-ice-50">{title}</h3>
      </div>
      {children}
    </div>
  );
}
