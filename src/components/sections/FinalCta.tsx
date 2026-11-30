import { motion } from 'framer-motion';
import { Mic, ArrowRight } from 'lucide-react';
import { VoiceOrb } from '@/components/VoiceOrb';
import { Starfield } from '@/components/Starfield';
import { Reveal } from '@/components/Reveal';

const EASE = [0.22, 1, 0.36, 1] as const;

interface FinalCtaProps {
  onGetStarted: () => void;
}

export function FinalCta({ onGetStarted }: FinalCtaProps) {
  return (
    <section id="cta" className="relative py-32 sm:py-44 overflow-hidden noise-overlay">
      <Starfield />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-3xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14),transparent_65%)] blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <Reveal>
          <div className="flex justify-center mb-10">
            <VoiceOrb size="lg" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tightest text-ice-50">
            Your benefits are <span className="text-gradient italic">closer than you think.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 text-base sm:text-lg text-ice-300/60 font-light max-w-xl mx-auto">
            One conversation is all it takes to find the schemes meant for you.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">
            <motion.button
              onClick={onGetStarted}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal px-10 py-4 text-[15px] font-semibold text-midnight-950 shadow-[0_0_54px_rgba(41,121,255,0.4)]"
            >
              <Mic className="w-5 h-5 transition-transform duration-300 group-hover:scale-125" />
              Start your conversation
            </motion.button>
            <a
              href="#schemes"
              className="inline-flex items-center gap-2 text-sm text-ice-300/70 hover:text-accent-teal transition-colors group"
            >
              Browse schemes first
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
