import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { UserPlus, Compass, FileText, Rocket } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const EASE = [0.22, 1, 0.36, 1] as const;

const STEPS = [
  {
    icon: UserPlus,
    title: 'Tell us about yourself',
    desc: 'Share your situation in your own words — no forms, no tick boxes. SUNO listens and remembers.',
  },
  {
    icon: Compass,
    title: 'Discover eligible schemes',
    desc: 'From thousands of schemes, SUNO surfaces the ones you actually qualify for, ranked by match.',
  },
  {
    icon: FileText,
    title: 'Understand benefits & documents',
    desc: 'See what each scheme offers and exactly which documents you need — explained plainly.',
  },
  {
    icon: Rocket,
    title: 'Get guided to apply',
    desc: 'Follow voice-led, step-by-step guidance to complete the application without getting stuck.',
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.5'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="how" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-ice-300/15 to-transparent" />
      <SectionHeading
        eyebrow="How it works"
        title={
          <>
            Four steps. <span className="text-gradient italic">One conversation.</span>
          </>
        }
        subtitle="From your first words to a completed application — SUNO guides every step."
      />

      <div ref={ref} className="relative max-w-6xl mx-auto px-6 mt-16 sm:mt-24">
        {/* spine */}
        <div className="absolute left-6 sm:left-1/2 sm:-translate-x-px top-2 bottom-2 w-px bg-ice-300/10" aria-hidden />
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-6 sm:left-1/2 sm:-translate-x-px top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent-cyan via-accent-teal to-accent-blue"
          aria-hidden
        />

        <div className="space-y-16 sm:space-y-24">
          {STEPS.map((s, i) => (
            <Step key={s.title} step={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Step({ step, index }: { step: (typeof STEPS)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative grid sm:grid-cols-2 gap-8 sm:gap-16 items-center">
      {/* node */}
      <motion.div style={{ y, opacity }} className="absolute left-6 sm:left-1/2 sm:-translate-x-1/2 top-2 z-10">
        <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full bg-accent-teal/25"
            animate={{ scale: [1, 1.7], opacity: [0.6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.3, ease: 'easeOut' }}
          />
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full glass flex items-center justify-center">
            <step.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent-teal" strokeWidth={1.7} />
          </div>
        </div>
      </motion.div>

      {/* content card */}
      <motion.div
        style={{ y, opacity }}
        className={`pl-20 sm:pl-0 ${isLeft ? 'sm:order-1 sm:pr-16 sm:text-right' : 'sm:order-2 sm:pl-16'}`}
      >
        <div className="glass rounded-2xl p-6 sm:p-7">
          <span className="font-display text-5xl text-ice-300/10">{String(index + 1).padStart(2, '0')}</span>
          <h3 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-ice-50">{step.title}</h3>
          <p className="mt-2.5 text-[14px] leading-relaxed text-ice-300/60 font-light max-w-md sm:ml-auto max-sm:!mr-auto">
            {step.desc}
          </p>
        </div>
      </motion.div>

      {/* spacer for the other column */}
      <div className={`hidden sm:block ${isLeft ? 'sm:order-2' : 'sm:order-1'}`} />
    </div>
  );
}
