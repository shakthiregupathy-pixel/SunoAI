import { motion } from 'framer-motion';
import {
  GraduationCap, HeartPulse, Wheat, Baby, Wallet, Home, Briefcase, Coins,
} from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORIES = [
  { icon: GraduationCap, name: 'Education', count: '120+ schemes', accent: 'from-accent-blue to-accent-cyan', glow: 'rgba(41,121,255,0.3)' },
  { icon: HeartPulse, name: 'Healthcare', count: '80+ schemes', accent: 'from-accent-teal to-accent-cyan', glow: 'rgba(56,189,248,0.3)' },
  { icon: Wheat, name: 'Agriculture', count: '65+ schemes', accent: 'from-accent-cyan to-accent-blue', glow: 'rgba(110,231,255,0.3)' },
  { icon: Baby, name: 'Women & Child Welfare', count: '50+ schemes', accent: 'from-accent-blue to-accent-teal', glow: 'rgba(41,121,255,0.3)' },
  { icon: Wallet, name: 'Pension', count: '40+ schemes', accent: 'from-accent-teal to-accent-blue', glow: 'rgba(56,189,248,0.3)' },
  { icon: Home, name: 'Housing', count: '35+ schemes', accent: 'from-accent-cyan to-accent-teal', glow: 'rgba(110,231,255,0.3)' },
  { icon: Briefcase, name: 'Employment', count: '70+ schemes', accent: 'from-accent-blue to-accent-cyan', glow: 'rgba(41,121,255,0.3)' },
  { icon: Coins, name: 'Financial Assistance', count: '90+ schemes', accent: 'from-accent-teal to-accent-cyan', glow: 'rgba(56,189,248,0.3)' },
];

export function Categories({ onExplore }: { onExplore: () => void }) {
  return (
    <section id="schemes" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute top-1/4 -left-40 w-[50vw] max-w-xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.1),transparent_65%)] blur-3xl" />
      <SectionHeading
        eyebrow="Explore schemes"
        title={
          <>
            Every category, <span className="text-gradient italic">one voice away.</span>
          </>
        }
        subtitle="Browse the domains SUNO understands — or simply describe your need and let it find the right one."
      />

      <div className="max-w-6xl mx-auto px-6 mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {CATEGORIES.map((c, i) => (
          <motion.button
            key={c.name}
            onClick={onExplore}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: (i % 4) * 0.1, ease: EASE }}
            className="group relative rounded-3xl border border-ice-300/[0.09] bg-ice-300/[0.03] p-6 sm:p-7 overflow-hidden transition-all duration-500 hover:border-accent-teal/30 hover:-translate-y-1.5"
          >
            <div
              className="absolute -top-14 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{ background: `radial-gradient(circle, ${c.glow}, transparent 70%)` }}
            />
            <div className={cn('relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br p-[1.5px] mb-5', c.accent)}>
              <div className="w-full h-full rounded-2xl bg-midnight-800 flex items-center justify-center">
                <c.icon className="w-6 h-6 text-accent-teal" strokeWidth={1.6} />
              </div>
            </div>
            <h3 className="text-[15px] sm:text-base font-semibold text-ice-50 leading-tight">{c.name}</h3>
            <p className="mt-1.5 text-[12px] text-ice-300/50 font-light">{c.count}</p>
            <div className="mt-4 h-px w-full bg-gradient-to-r from-accent-teal/0 via-accent-teal/40 to-accent-teal/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
          </motion.button>
        ))}
      </div>
    </section>
  );
}
