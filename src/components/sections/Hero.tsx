import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Mic, Compass, Sparkles } from 'lucide-react';
import { VoiceOrb } from '@/components/VoiceOrb';
import { Starfield } from '@/components/Starfield';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ onTalkToSuno, onExplore }: { onTalkToSuno: () => void; onExplore: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const yOrb = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center overflow-hidden noise-overlay">
      <Starfield />
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[130vw] sm:w-[90vw] max-w-5xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.16),transparent_62%)] blur-3xl" />
      <div className="absolute bottom-[-30%] -left-24 w-[70vw] max-w-2xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12),transparent_65%)] blur-3xl" />

      <motion.div style={{ opacity }} className="relative w-full max-w-7xl mx-auto px-6 pt-32 pb-24 grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
        {/* copy */}
        <motion.div style={{ y: yText }} className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent-teal" />
            <span className="text-xs tracking-wider2 uppercase text-ice-300/80">Voice-first scheme navigator</span>
          </motion.div>

          <h1 className="font-display leading-[1.02] tracking-tightest">
            <motion.span
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.28, ease: EASE }}
              className="block text-5xl sm:text-6xl lg:text-[5rem] text-ice-50"
            >
              The benefits you deserve.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.45, ease: EASE }}
              className="block text-5xl sm:text-6xl lg:text-[5rem] text-gradient italic"
            >
              Just speak.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.68, ease: EASE }}
            className="mt-7 text-lg sm:text-xl text-ice-300/60 font-light leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            Discover government schemes, understand your eligibility and access benefits — all through a simple conversation in your own language.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          >
            <button
              onClick={onTalkToSuno}
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal px-8 py-4 text-[15px] font-semibold text-midnight-950 shadow-[0_0_44px_rgba(41,121,255,0.35)] transition-transform duration-300 hover:scale-[1.04] active:scale-95"
            >
              <Mic className="w-5 h-5" />
              Talk to SUNO
            </button>
            <button
              onClick={onExplore}
              className="inline-flex items-center gap-2.5 rounded-full glass px-7 py-4 text-[15px] font-medium text-ice-100 hover:border-accent-teal/40 transition-colors duration-300"
            >
              <Compass className="w-4 h-4 text-accent-teal" />
              Explore Schemes
            </button>
          </motion.div>
        </motion.div>

        {/* orb */}
        <motion.div style={{ y: yOrb }} className="relative flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.3, delay: 0.4, ease: EASE }}
            className="relative"
          >
            <VoiceOrb size="lg" />

            {/* floating speech bubble */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1.1, ease: EASE }}
              className="absolute -top-2 -left-4 sm:left-0"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass rounded-2xl rounded-bl-sm px-5 py-3.5 shadow-[0_18px_50px_rgba(3,7,18,0.55)] max-w-[230px]"
              >
                <p className="text-[13px] leading-snug text-ice-100/90">
                  “Do I qualify for a scholarship?”
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.span
                      key={i}
                      className="w-1 rounded-full bg-accent-teal"
                      animate={{ height: [4, 12, 4] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
                    />
                  ))}
                  <span className="ml-1.5 text-[10px] uppercase tracking-wider text-ice-300/50">Listening</span>
                </div>
              </motion.div>
            </motion.div>

            {/* floating chip */}
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-3 -right-2 sm:-right-6 glass rounded-full px-4 py-2 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-teal animate-pulse" />
              <span className="text-[11px] text-ice-300/80">3 schemes matched</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* scroll fade to trust strip */}
      <motion.div style={{ opacity }} className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-midnight-900 to-transparent pointer-events-none" />
    </section>
  );
}
