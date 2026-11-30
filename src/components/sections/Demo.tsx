import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mic, Sparkles, Volume2 } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { VoiceOrb } from '@/components/VoiceOrb';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

interface DemoResponse {
  id: string;
  prompt: string;
  transcript: string;
  intent: string;
  reply: string;
  actions: { label: string; detail: string }[];
}

const RESPONSES: DemoResponse[] = [
  {
    id: 'scholarship',
    prompt: 'Do I qualify for a scholarship?',
    transcript: '“I need to know if I qualify for a scholarship.”',
    intent: 'Scholarship discovery',
    reply: 'Yes — based on what you told me, you likely qualify for two national scholarships and one state grant. Here is what matters most:',
    actions: [
      { label: 'Eligibility', detail: 'Household income under the limit, enrolled full-time, first undergraduate degree.' },
      { label: 'Documents', detail: 'Aadhaar, income certificate, latest marksheet, bank passbook.' },
      { label: 'Next step', detail: 'Applications close in 12 days — start the guided application now.' },
    ],
  },
  {
    id: 'housing',
    prompt: 'How do I apply for housing support?',
    transcript: '“I need help applying for a housing support scheme.”',
    intent: 'Housing assistance',
    reply: 'I found a housing support scheme you qualify for. Here is the shortest path to apply:',
    actions: [
      { label: 'Eligibility', detail: 'No owned residence in your name, household in the low-income register.' },
      { label: 'Documents', detail: 'Aadhaar, address proof, income certificate, family declaration.' },
      { label: 'Next step', detail: 'Apply online in 4 minutes — I can walk you through each field.' },
    ],
  },
  {
    id: 'pension',
    prompt: 'What pension can my father get?',
    transcript: '“My father is 68 and has no pension. Can you help?”',
    intent: 'Pension discovery',
    reply: 'At 68, your father qualifies for the old-age pension, and possibly a state top-up. I checked three schemes:',
    actions: [
      { label: 'Eligibility', detail: 'Age above 60, no other pension, household in the low-income register.' },
      { label: 'Documents', detail: 'Aadhaar, age proof, bank account in his name, declaration form.' },
      { label: 'Next step', detail: 'You can file on his behalf — I can guide you through it.' },
    ],
  },
  {
    id: 'health',
    prompt: 'Is there a free health checkup near me?',
    transcript: '“Are there free health checkups near me this month?”',
    intent: 'Health services',
    reply: 'Yes — a free municipal health camp runs this week within two kilometres, plus a monthly screening:',
    actions: [
      { label: 'Eligibility', detail: 'Open to all residents. Bring an ID on the day.' },
      { label: 'Where', detail: 'Community hall, Sector 12 — 9am to 3pm, Tuesday to Saturday.' },
      { label: 'Next step', detail: 'No booking needed. Walk in, or let SUNO set a reminder.' },
    ],
  },
];

export function Demo() {
  const [active, setActive] = useState<DemoResponse>(RESPONSES[0]);
  const [phase, setPhase] = useState<'idle' | 'listening' | 'responding'>('idle');

  const runScenario = (r: DemoResponse) => {
    if (phase !== 'idle') return;
    setActive(r);
    setPhase('listening');
    window.setTimeout(() => setPhase('responding'), 1500);
    window.setTimeout(() => setPhase('idle'), 2200);
  };

  return (
    <section id="demo" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute top-1/3 -right-40 w-[50vw] max-w-xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.1),transparent_65%)] blur-3xl" />

      <SectionHeading
        eyebrow="Try it now"
        title={
          <>
            Talk to <span className="text-gradient italic">SUNO.</span>
          </>
        }
        subtitle="Tap a question and watch SUNO listen, understand and answer — simulated right here in your browser."
      />

      <div className="max-w-6xl mx-auto px-6 mt-14 sm:mt-20 grid lg:grid-cols-[1fr_1.2fr] gap-8 items-start">
        <div className="space-y-3">
          <p className="text-[11px] tracking-wider2 uppercase text-ice-300/50 font-semibold px-1">Try asking</p>
          {RESPONSES.map((r) => (
            <button
              key={r.id}
              onClick={() => runScenario(r)}
              className={cn(
                'group w-full text-left rounded-2xl px-5 py-4 border transition-all duration-300 flex items-center justify-between gap-4',
                active.id === r.id
                  ? 'border-accent-teal/45 bg-accent-teal/[0.07] shadow-[0_0_30px_rgba(41,121,255,0.12)]'
                  : 'border-ice-300/10 bg-ice-300/[0.03] hover:border-accent-teal/30 hover:bg-ice-300/[0.06]'
              )}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className={cn(
                  'w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300',
                  active.id === r.id ? 'bg-accent-teal/15' : 'bg-ice-300/[0.07] group-hover:bg-accent-teal/10'
                )}>
                  <Mic className="w-4 h-4 text-accent-teal" />
                </div>
                <span className="text-[14px] text-ice-100/85">{r.prompt}</span>
              </div>
              <Sparkles className={cn('w-4 h-4 shrink-0 transition-opacity', active.id === r.id ? 'text-accent-teal opacity-100' : 'opacity-0 group-hover:opacity-40')} />
            </button>
          ))}
        </div>

        <div className="glass rounded-3xl p-6 sm:p-8 relative overflow-hidden min-h-[430px]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <VoiceOrb size="md" className="scale-[0.62] -m-4" />
              <div>
                <p className="text-sm font-semibold text-ice-50">SUNO</p>
                <p className="text-[11px] text-ice-300/50 flex items-center gap-1.5">
                  <span className={cn('w-1.5 h-1.5 rounded-full', phase === 'listening' ? 'bg-accent-teal animate-pulse' : 'bg-ice-300/40')} />
                  {phase === 'listening' ? 'Listening…' : phase === 'responding' ? 'Thinking…' : 'Ready when you are'}
                </p>
              </div>
            </div>
            <Volume2 className="w-4 h-4 text-ice-300/40" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="space-y-4"
            >
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-accent-blue/15 border border-accent-blue/25 px-4 py-3">
                  <p className="text-[13px] text-ice-100/90">{active.transcript}</p>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25, duration: 0.4, ease: EASE }}
                className="flex justify-start"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-teal/10 border border-accent-teal/25 px-3 py-1 text-[11px] text-accent-teal">
                  <Sparkles className="w-3 h-3" />
                  {active.intent}
                </span>
              </motion.div>

              <div className="flex justify-start">
                <div className="max-w-[92%] rounded-2xl rounded-bl-sm bg-ice-300/[0.05] border border-ice-300/10 px-4 py-3.5">
                  <p className="text-[13px] leading-relaxed text-ice-100/85">{active.reply}</p>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                {active.actions.map((a, i) => (
                  <motion.div
                    key={a.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.16, duration: 0.5, ease: EASE }}
                    className="flex items-start gap-3 rounded-xl bg-midnight-800/60 border border-ice-300/[0.07] px-4 py-3"
                  >
                    <span className="mt-0.5 text-[10px] uppercase tracking-wider text-accent-cyan font-semibold shrink-0 w-20">{a.label}</span>
                    <span className="text-[12.5px] leading-relaxed text-ice-300/75">{a.detail}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
