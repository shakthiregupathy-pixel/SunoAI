import { motion } from 'framer-motion';
import { Languages, ClipboardCheck, BadgeCheck, Users } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const TRUST = [
  { icon: Languages, label: 'Multilingual assistance' },
  { icon: ClipboardCheck, label: 'Simple eligibility guidance' },
  { icon: BadgeCheck, label: 'Verified scheme information' },
  { icon: Users, label: 'Designed for everyone' },
];

export function Trust() {
  return (
    <section className="relative py-14 sm:py-16 border-y border-ice-300/[0.07] bg-midnight-950/40">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
        {TRUST.map((t, i) => (
          <motion.div
            key={t.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
            className="flex items-center gap-3 justify-center sm:justify-start"
          >
            <div className="w-10 h-10 rounded-xl glass flex items-center justify-center shrink-0">
              <t.icon className="w-4.5 h-4.5 text-accent-teal" strokeWidth={1.7} />
            </div>
            <span className="text-[13.5px] sm:text-sm text-ice-200/80 font-light leading-tight">{t.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
