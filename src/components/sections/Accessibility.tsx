import { motion } from 'framer-motion';
import { Ear, BookOpen, MousePointerClick } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Starfield } from '@/components/Starfield';

const EASE = [0.22, 1, 0.36, 1] as const;

const GROUPS = [
  {
    icon: Ear,
    title: 'For the elderly',
    desc: 'No tiny text or endless menus. Just speak naturally and SUNO answers — patiently, in your language, at your pace.',
  },
  {
    icon: BookOpen,
    title: 'For people with low literacy',
    desc: 'You do not need to read or write fluently. SUNO turns spoken questions into clear, spoken guidance.',
  },
  {
    icon: MousePointerClick,
    title: 'For anyone lost in government portals',
    desc: 'Complex online services become one simple conversation. SUNO handles the steps so you never get stuck.',
  },
];

export function Accessibility() {
  return (
    <section id="accessibility" className="relative py-28 sm:py-36 overflow-hidden noise-overlay">
      <Starfield className="opacity-50" />
      <div className="absolute bottom-0 right-1/4 w-[60vw] max-w-2xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.1),transparent_65%)] blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-[1fr_1.1fr] gap-14 items-center">
        {/* left copy */}
        <div>
          <SectionHeading
            className="!mx-0 !text-left"
            eyebrow="Accessibility first"
            title={
              <>
                Built for the people who <span className="text-gradient italic">need it most.</span>
              </>
            }
            subtitle="Government services should not require a computer expert. SUNO meets people where they are — with voice, patience and dignity."
          />

          <Reveal delay={0.2}>
            <div className="mt-10 glass rounded-2xl p-6 max-w-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center shrink-0">
                  <Ear className="w-5 h-5 text-midnight-950" />
                </div>
                <div className="flex items-end gap-1 h-6">
                  {[8, 16, 11, 20, 14, 18, 10].map((h, i) => (
                    <motion.span
                      key={i}
                      className="w-1 rounded-full bg-gradient-to-t from-accent-blue to-accent-teal"
                      animate={{ height: [h * 0.4, h, h * 0.5, h] }}
                      transition={{ duration: 1.3, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
                    />
                  ))}
                </div>
              </div>
              <p className="text-[14px] text-ice-100/85 leading-relaxed font-light">
                “मुझे अपनी पेंशन के बारे में जानकारी चाहिए।”
              </p>
              <p className="mt-2 text-[11.5px] text-ice-300/45">
                Voice input · auto-detected Hindi · spoken reply
              </p>
            </div>
          </Reveal>
        </div>

        {/* right cards */}
        <div className="space-y-4">
          {GROUPS.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.14, ease: EASE }}
              className="group glass rounded-2xl p-6 sm:p-7 flex items-start gap-5 hover:border-accent-teal/30 transition-colors duration-500"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center shrink-0 group-hover:bg-accent-teal/15 transition-colors">
                <g.icon className="w-5.5 h-5.5 text-accent-teal" strokeWidth={1.7} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ice-50">{g.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ice-300/60 font-light">{g.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
