import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mic, Languages as LanguagesIcon } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

interface LangContent {
  code: string;
  native: string;
  command: string;
  understood: string;
  reply: string;
}

const LANGS: LangContent[] = [
  {
    code: 'en',
    native: 'English',
    command: '“Do I qualify for a housing support scheme?”',
    understood: 'Intent: housing assistance · location: your district',
    reply: 'Yes — I found a housing support scheme you qualify for. You will need your ID, an address proof and income details. Shall I start the application?',
  },
  {
    code: 'hi',
    native: 'हिन्दी',
    command: '“क्या मैं आवास सहायता योजना के लिए पात्र हूँ?”',
    understood: 'उद्देश्य: आवास सहायता · स्थान: आपका ज़िला',
    reply: 'जी हाँ — मैंने एक आवास सहायता योजना खोजी है जसके लिए आप पात्र हैं। आपको अपना आईडी, पते का प्रमाण और आय की जानकारी चाहिए। क्या मैं आवेदन शुरू करूँ?',
  },
  {
    code: 'ta',
    native: 'தமிழ்',
    command: '“நான் வீட்டு உதவித் திட்டத்திற்கு தகுதி உள்ளவனா?”',
    understood: 'நோக்கம்: வீட்டு உதவி · இடம்: உங்கள் மாவட்டம்',
    reply: 'ஆம் — நீங்கள் தகுதியுடைய ஒரு வீட்டு உதவித் திட்டத்தை கண்டுபிடித்துள்ளேன். உங்கள் அடையாள அட்டை, முகவரி ஆவணம் மற்றும் வருமான விவரங்கள் தேவை. விண்ணப்பத்தைத் தொடங்கட்டா?',
  },
];

export function Languages() {
  const [lang, setLang] = useState<LangContent>(LANGS[0]);

  return (
    <section id="languages" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute bottom-0 -left-32 w-[55vw] max-w-xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.1),transparent_65%)] blur-3xl" />

      <SectionHeading
        eyebrow="Multilingual by design"
        icon={LanguagesIcon}
        title={
          <>
            Every voice, <span className="text-gradient italic">every language.</span>
          </>
        }
        subtitle="SUNO understands you in the language you think in. Switch below and watch the same conversation flow."
      />

      <div className="mt-12 flex justify-center px-6">
        <div className="glass rounded-full p-1.5 flex gap-1 relative">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => setLang(l)}
              className={cn(
                'relative rounded-full px-6 sm:px-8 py-2.5 text-sm transition-colors duration-300 z-10',
                lang.code === l.code ? 'text-midnight-950 font-semibold' : 'text-ice-300/70 hover:text-ice-50'
              )}
            >
              {lang.code === l.code && (
                <motion.span
                  layoutId="lang-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal"
                  transition={{ duration: 0.45, ease: EASE }}
                />
              )}
              <span className="relative">{l.native}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 mt-12">
        <div className="glass rounded-3xl p-6 sm:p-10 relative overflow-hidden min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={lang.code}
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <div className="flex justify-end">
                <div className="max-w-[88%] rounded-2xl rounded-br-sm bg-accent-blue/15 border border-accent-blue/25 px-5 py-4">
                  <p className="text-[15px] leading-relaxed text-ice-100/90">{lang.command}</p>
                </div>
              </div>
              <div className="mt-4 flex justify-start">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent-teal/10 border border-accent-teal/25 px-3.5 py-1.5 text-[11.5px] text-accent-teal">
                  <Mic className="w-3 h-3" />
                  {lang.understood}
                </span>
              </div>
              <div className="mt-4 flex justify-start">
                <div className="max-w-[90%] rounded-2xl rounded-bl-sm bg-ice-300/[0.05] border border-ice-300/10 px-5 py-4">
                  <p className="text-[14.5px] leading-relaxed text-ice-100/85">{lang.reply}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-6 text-center text-sm text-ice-300/50 font-light">
          One conversation engine. <span className="text-ice-100/80">Dozens of languages.</span> Zero re-learning.
        </p>
      </div>
    </section>
  );
}
