import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, FileText, CalendarClock, Sparkles, ArrowRight } from 'lucide-react';
import type { Scheme } from '@/lib/demoData';

const EASE = [0.22, 1, 0.36, 1] as const;

interface SchemeDetailModalProps {
  scheme: Scheme | null;
  onClose: () => void;
}

export function SchemeDetailModal({ scheme, onClose }: SchemeDetailModalProps) {
  return (
    <AnimatePresence>
      {scheme && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-midnight-950/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative glass rounded-3xl w-full max-w-lg max-h-[88vh] overflow-y-auto p-7 sm:p-8 shadow-[0_30px_80px_rgba(3,7,18,0.6)]"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-ice-300/[0.06] flex items-center justify-center text-ice-300/70 hover:text-ice-50 hover:bg-ice-300/[0.1] transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-flex items-center gap-2 rounded-full bg-accent-teal/10 border border-accent-teal/25 px-3.5 py-1.5 text-[11.5px] text-accent-teal">
              <Sparkles className="w-3 h-3" />
              {scheme.category} · {scheme.match}% match
            </span>

            <h2 className="mt-5 font-display text-3xl sm:text-4xl tracking-tight text-ice-50 leading-tight">
              {scheme.name}
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ice-300/70 font-light">
              {scheme.description}
            </p>

            <div className="mt-6 rounded-2xl bg-gradient-to-br from-accent-blue/10 to-accent-teal/10 border border-accent-teal/20 p-5">
              <p className="text-[11px] uppercase tracking-wider2 text-accent-cyan font-semibold mb-1.5">Benefit</p>
              <p className="text-[15px] text-ice-50 font-medium">{scheme.benefit}</p>
            </div>

            <div className="mt-5 space-y-4">
              <Block icon={CheckCircle2} title="Eligibility">
                {scheme.eligibility}
              </Block>

              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <FileText className="w-4 h-4 text-accent-teal" />
                  <p className="text-[11px] uppercase tracking-wider2 text-ice-100/80 font-semibold">Documents required</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {scheme.documents.map((d) => (
                    <span key={d} className="rounded-lg bg-ice-300/[0.06] border border-ice-300/10 px-3 py-1.5 text-[12.5px] text-ice-200/80">
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <Block icon={CalendarClock} title="Application window">
                {scheme.deadline}
              </Block>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 font-semibold text-[14px] py-3.5 shadow-[0_0_28px_rgba(41,121,255,0.3)] hover:shadow-[0_0_40px_rgba(41,121,255,0.5)] transition-shadow duration-300">
                Start guided application
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="rounded-xl glass px-5 py-3.5 text-[14px] text-ice-100 hover:border-accent-teal/40 transition-colors">
                Save for later
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Block({ icon: Icon, title, children }: { icon: typeof CheckCircle2; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2.5">
        <Icon className="w-4 h-4 text-accent-teal" />
        <p className="text-[11px] uppercase tracking-wider2 text-ice-100/80 font-semibold">{title}</p>
      </div>
      <p className="text-[13.5px] leading-relaxed text-ice-300/70 font-light">{children}</p>
    </div>
  );
}
