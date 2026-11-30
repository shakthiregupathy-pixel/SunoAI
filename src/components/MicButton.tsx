import { motion, AnimatePresence } from 'framer-motion';
import { Mic, AudioLines } from 'lucide-react';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

type Phase = 'idle' | 'listening' | 'thinking' | 'answered';

interface MicButtonProps {
  phase: Phase;
  onToggle: () => void;
}

export function MicButton({ phase, onToggle }: MicButtonProps) {
  const isListening = phase === 'listening';

  return (
    <div className="relative flex flex-col items-center">
      {/* pulse rings while listening */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center pointer-events-none">
        {isListening &&
          [0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute rounded-full border border-accent-teal/50"
              style={{ width: '60%', height: '60%' }}
              animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: (2.4 / 3) * i, ease: 'easeOut' }}
            />
          ))}
      </div>

      {/* rotating halo */}
      <motion.div
        className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full blur-2xl pointer-events-none"
        style={{
          background: 'conic-gradient(from 0deg, rgba(41,121,255,0.35), rgba(110,231,255,0.15), rgba(56,189,248,0.3), rgba(41,121,255,0.35))',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
      />

      <motion.button
        onClick={onToggle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.3, ease: EASE }}
        className={cn(
          'relative w-32 h-32 sm:w-40 sm:h-40 rounded-full glass flex items-center justify-center shadow-[0_0_70px_rgba(41,121,255,0.3)]',
          isListening && 'shadow-[0_0_90px_rgba(41,121,255,0.5)]'
        )}
        aria-label="Speak to SUNO"
      >
        <div className="absolute inset-[3px] rounded-full bg-gradient-to-br from-midnight-700/90 to-midnight-900/95" />
        <AnimatePresence mode="wait">
          {phase === 'thinking' ? (
            <motion.div
              key="thinking"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="relative flex items-end gap-1 h-9"
            >
              {[14, 24, 18, 28, 20].map((h, i) => (
                <motion.span
                  key={i}
                  className="w-1.5 rounded-full bg-accent-teal"
                  animate={{ height: [h * 0.4, h, h * 0.5, h] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
                />
              ))}
            </motion.div>
          ) : phase === 'answered' ? (
            <motion.div
              key="answered"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="relative"
            >
              <AudioLines className="w-10 h-10 sm:w-12 sm:h-12 text-accent-teal" strokeWidth={1.6} />
            </motion.div>
          ) : (
            <motion.div
              key="mic"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="relative"
            >
              <Mic className="w-12 h-12 sm:w-14 sm:h-14 text-accent-teal" strokeWidth={1.6} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-7 text-sm sm:text-base font-semibold text-ice-50 tracking-wide"
      >
        Speak to SUNO
      </motion.p>
      <p className="mt-1.5 text-[12px] text-ice-300/50 font-light">
        {phase === 'listening' ? 'Listening… tap to stop' : 'Tap and ask your question'}
      </p>
    </div>
  );
}
