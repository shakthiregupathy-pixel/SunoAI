import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  icon?: LucideIcon;
  className?: string;
}

export function SectionHeading({ eyebrow, title, subtitle, icon: Icon, className }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn('max-w-3xl mx-auto text-center px-6', className)}
    >
      {Icon && (
        <div className="mb-6 flex justify-center">
          <div className="glass rounded-2xl p-3.5">
            <Icon className="w-5 h-5 text-accent-teal" />
          </div>
        </div>
      )}
      <p className="text-[11px] tracking-wider2 uppercase text-accent-cyan/80 font-semibold mb-5">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tightest text-ice-50">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base sm:text-lg text-ice-300/60 font-light leading-relaxed max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
