import { cn } from '@/lib/utils';

export function Starfield({ className }: { className?: string }) {
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden>
      {STARS.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-cream-200"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            opacity: s.o,
            animation: `floatY ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

const STARS = Array.from({ length: 70 }, (_, i) => {
  const rand = mulberry(i + 1);
  return {
    x: Math.floor(rand() * 100),
    y: Math.floor(rand() * 100),
    size: rand() > 0.85 ? 2.5 : 1.4,
    o: 0.12 + rand() * 0.4,
    dur: 5 + rand() * 8,
    delay: rand() * 6,
  };
});

function mulberry(seed: number) {
  let a = seed * 10000;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
