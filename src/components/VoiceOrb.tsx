import { motion } from 'framer-motion';
import { AudioLines } from 'lucide-react';
import { cn } from '@/lib/utils';

export function VoiceOrb({ className, size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  const dims = size === 'lg' ? 'w-40 h-40 sm:w-52 sm:h-52' : 'w-28 h-28 sm:w-32 sm:h-32';
  const rings = size === 'lg' ? 5 : 4;

  return (
    <div className={cn('relative flex items-center justify-center', size === 'lg' ? 'w-72 h-72 sm:w-96 sm:h-96' : 'w-48 h-48', className)}>
      {/* expanding pulse rings */}
      {Array.from({ length: rings }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full border border-accent-teal/40"
          style={{ width: '45%', height: '45%' }}
          animate={{ scale: [1, 2.6], opacity: [0.55, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, delay: (3.4 / rings) * i, ease: 'easeOut' }}
        />
      ))}

      {/* slow rotating gradient halo */}
      <motion.div
        className="absolute w-[78%] h-[78%] rounded-full blur-2xl"
        style={{
          background: 'conic-gradient(from 0deg, rgba(41,121,255,0.35), rgba(110,231,255,0.15), rgba(56,189,248,0.3), rgba(41,121,255,0.35))',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      />

      {/* glass core */}
      <motion.div
        className={cn('relative rounded-full glass flex items-center justify-center shadow-[0_0_80px_rgba(41,121,255,0.28)]', dims)}
        animate={{ scale: [1, 1.045, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="absolute inset-[3px] rounded-full bg-gradient-to-br from-midnight-700/90 to-midnight-900/95" />
        <AudioLines className="relative w-9 h-9 sm:w-11 sm:h-11 text-accent-teal" strokeWidth={1.6} />
      </motion.div>

      {/* orbiting satellites */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_14px_rgba(110,231,255,0.9)]" />
      </motion.div>
      <motion.div
        className="absolute inset-[14%]"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent-teal shadow-[0_0_10px_rgba(41,121,255,0.9)]" />
      </motion.div>
    </div>
  );
}
