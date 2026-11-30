import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, Mic, MicOff, Send, Volume2, VolumeX, Square, Trash2,
  Sparkles, Check, Pencil, X, AlertTriangle, ArrowRight, Languages as LanguagesIcon,
  Users, Play, Info,
} from 'lucide-react';
import { Starfield } from '@/components/Starfield';
import { SchemeDetailView } from '@/components/SchemeDetailView';
import { useSpeechRecognition } from '@/lib/useSpeechRecognition';
import { useSpeechSynthesis } from '@/lib/useSpeechSynthesis';
import { generateResponse } from '@/lib/responseEngine';
import { LANGUAGES, getLang } from '@/lib/languages';
import type { SchemeRecord } from '@/lib/schemesData';
import { DEMO_PROFILES, DEMO_MODE_NOTICE, type DemoProfile } from '@/lib/demoProfiles';
import { loadSettings, saveConversation, type StoredMessage } from '@/lib/storage';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

type Phase = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';
type Sender = 'user' | 'assistant';

interface Message {
  id: string;
  sender: Sender;
  text: string;
  schemes?: SchemeRecord[];
  followUp?: string;
}

interface VoiceAssistantProps {
  onExit: () => void;
}

export function VoiceAssistant({ onExit }: VoiceAssistantProps) {
  const [langCode, setLangCode] = useState(() => loadSettings().language || 'en');
  const lang = getLang(langCode);
  const [phase, setPhase] = useState<Phase>('idle');
  const [messages, setMessages] = useState<Message[]>([
    { id: 'greet', sender: 'assistant', text: LANGUAGES[0].greeting },
  ]);
  const [demoProfile, setDemoProfile] = useState<DemoProfile | null>(null);
  const [draft, setDraft] = useState(''); // editable transcription
  const [editing, setEditing] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [selectedScheme, setSelectedScheme] = useState<SchemeRecord | null>(null);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const historyRef = useRef<HTMLDivElement>(null);
  const synth = useSpeechSynthesis();

  const handleSubmitQuestion = useCallback(
    (question: string) => {
      const clean = question.trim();
      if (!clean || phase === 'processing' || phase === 'listening') return;

      const userMsg: Message = { id: `u-${Date.now()}`, sender: 'user', text: clean };
      setMessages((m) => [...m, userMsg]);
      setDraft('');
      setEditing(false);
      setPhase('processing');

      // Simulated "thinking" delay so the processing indicator is visible.
      window.setTimeout(() => {
        const res = generateResponse(clean, langCode, demoProfile);
        const aiMsg: Message = {
          id: `a-${Date.now()}`,
          sender: 'assistant',
          text: res.text,
          schemes: res.schemes,
          followUp: res.followUp,
        };
        setMessages((m) => [...m, aiMsg]);
        setPhase('speaking');
        synth.speak(res.text, lang.bcp47);
      }, 1100);
    },
    [phase, langCode, lang.bcp47, synth, demoProfile],
  );

  // When recognition produces a final transcript, drop it into the editable draft
  // so the user can confirm or fix it before we submit anything.
  const handleFinalResult = useCallback((finalText: string) => {
    setDraft(finalText);
    setEditing(true);
    setPhase('idle');
  }, []);

  const handleRecError = useCallback(
    (error: string) => {
      setPhase('error');
      setStatusNote(null);
      // Show the friendly error message in the user's language as an assistant bubble.
      const langNow = getLang(langCode);
      const errMsg: Message = { id: `e-${Date.now()}`, sender: 'assistant', text: langNow.error };
      setMessages((m) => [...m, errMsg]);
      // Auto-recover to idle after a moment.
      window.setTimeout(() => setPhase('idle'), 2500);
      // Common guidance for permission / no-speech errors.
      if (error === 'not-allowed' || error === 'service-not-allowed') {
        setStatusNote('Microphone access was blocked. Allow it in your browser settings to speak to SUNO.');
      } else if (error === 'no-speech') {
        setStatusNote('No speech was detected. Try speaking a little louder, or type your question below.');
      }
    },
    [langCode],
  );

  const rec = useSpeechRecognition({
    lang: lang.bcp47,
    onResult: handleFinalResult,
    onError: handleRecError,
  });

  const startListening = useCallback(() => {
    if (!rec.supported) {
      setStatusNote('Voice input is not supported in this browser. You can type your question below instead.');
      setPhase('idle');
      return;
    }
    synth.stop(); // stop any ongoing speech before listening
    setPhase('idle');
    setStatusNote(null);
    setDraft('');
    setEditing(false);
    rec.start();
    setPhase('listening');
  }, [rec, synth]);

  const stopListening = useCallback(() => {
    rec.stop();
    setPhase('idle');
  }, [rec]);

  const stopSpeaking = useCallback(() => {
    synth.stop();
    setPhase('idle');
  }, [synth]);

  const clearConversation = useCallback(() => {
    synth.stop();
    setMessages([{ id: 'greet', sender: 'assistant', text: lang.greeting }]);
    setDraft('');
    setEditing(false);
    setTextInput('');
    setPhase('idle');
    setStatusNote(null);
  }, [synth, lang.greeting]);

  // Persist the conversation to local history once the exchange has settled
  // (assistant message added and speech finished). Runs debounced on changes.
  const persistedKeyRef = useRef<string | null>(null);
  useEffect(() => {
    const meaningful = messages.filter((m) => m.id !== 'greet' && m.sender === 'user');
    if (meaningful.length === 0) return;
    const key = `${langCode}:${meaningful.length}:${messages.length}`;
    if (persistedKeyRef.current === key) return;
    const t = window.setTimeout(() => {
      const first = messages.find((m) => m.sender === 'user');
      const title = (first?.text ?? 'Conversation').slice(0, 60);
      const now = new Date().toISOString();
      const existing = persistedKeyRef.current;
      void existing;
      const convId = `conv-${langCode}-${messages[0]?.id ?? 'greet'}`;
      const toStore: StoredMessage[] = messages
        .filter((m) => m.id !== 'greet')
        .map((m) => ({ sender: m.sender, text: m.text, at: now }));
      saveConversation({
        id: convId,
        title,
        langCode,
        startedAt: now,
        updatedAt: now,
        messages: toStore,
      });
      persistedKeyRef.current = key;
    }, 800);
    return () => window.clearTimeout(t);
  }, [messages, langCode]);

  const changeLanguage = useCallback(
    (code: string) => {
      synth.stop();
      setLangCode(code);
      setLangMenuOpen(false);
      const next = getLang(code);
      setMessages([{ id: 'greet-new', sender: 'assistant', text: next.greeting }]);
      setDraft('');
      setEditing(false);
      setPhase('idle');
    },
    [synth],
  );

  // Auto-scroll conversation to the latest message.
  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTo({ top: historyRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, phase]);

  // When speaking ends, return to idle.
  useEffect(() => {
    if (phase === 'speaking' && !synth.speaking) {
      const t = window.setTimeout(() => setPhase('idle'), 400);
      return () => window.clearTimeout(t);
    }
  }, [phase, synth.speaking]);

  const statusText =
    phase === 'listening' ? lang.listening :
    phase === 'processing' ? lang.processing :
    phase === 'speaking' ? 'SUNO is speaking…' :
    phase === 'error' ? 'Something went wrong' :
    'Tap the microphone and speak, or type below';

  return (
    <div className="relative min-h-screen bg-midnight text-ice-50 antialiased overflow-x-hidden flex flex-col">
      <Starfield className="opacity-40" />
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[130vw] sm:w-[90vw] max-w-5xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.12),transparent_62%)] blur-3xl pointer-events-none" />

      {/* top bar */}
      <header className="relative z-20 max-w-5xl mx-auto w-full px-4 sm:px-6 pt-5">
        <div className="glass rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between">
          <button
            onClick={onExit}
            className="flex items-center gap-2 text-[13px] text-ice-300/70 hover:text-ice-50 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">Back to dashboard</span>
            <span className="sm:hidden">Back</span>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-midnight-950" />
            </div>
            <span className="font-display text-lg tracking-wide text-ice-50 hidden sm:inline">
              SUNO <span className="text-accent-teal">AI</span>
            </span>
          </div>

          {/* language selector */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen((v) => !v)}
              className="flex items-center gap-2 rounded-full glass px-3.5 py-2 text-[12.5px] text-ice-100 hover:border-accent-teal/40 transition-colors"
            >
              <LanguagesIcon className="w-3.5 h-3.5 text-accent-teal" />
              <span className="hidden sm:inline">{lang.native}</span>
              <span className="sm:hidden">{lang.code.toUpperCase()}</span>
            </button>
            <AnimatePresence>
              {langMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setLangMenuOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="absolute right-0 top-12 z-20 glass rounded-2xl p-1.5 min-w-[160px] shadow-[0_18px_50px_rgba(3,7,18,0.5)]"
                  >
                    {LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => changeLanguage(l.code)}
                        className={cn(
                          'w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[13px] transition-colors',
                          l.code === langCode ? 'bg-accent-teal/10 text-ice-50' : 'text-ice-300/70 hover:bg-ice-300/[0.06] hover:text-ice-50',
                        )}
                      >
                        <span>{l.native}</span>
                        {l.code === langCode && <Check className="w-3.5 h-3.5 text-accent-teal" />}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* conversation history */}
      <div
        ref={historyRef}
        className="relative z-10 flex-1 overflow-y-auto max-w-3xl w-full mx-auto px-4 sm:px-6 pt-8 pb-72 scroll-smooth"
      >
        <div className="space-y-5">
          {/* demo mode banner */}
          <AnimatePresence>
            {demoProfile && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-start gap-2.5 rounded-xl border border-accent-cyan/25 bg-accent-cyan/[0.07] px-4 py-3"
              >
                <Info className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-[12.5px] text-ice-100/85 leading-relaxed">{DEMO_MODE_NOTICE}</p>
                  <p className="mt-1 text-[11.5px] text-ice-300/55">
                    Trying as <span className="text-accent-cyan font-semibold">{demoProfile.name}</span>
                  </p>
                </div>
                <button
                  onClick={() => { setDemoProfile(null); }}
                  className="text-[11.5px] text-ice-300/60 hover:text-ice-50 underline underline-offset-2 shrink-0"
                >
                  Exit demo
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} onViewScheme={(s) => setSelectedScheme(s)} />
          ))}

          {/* live processing indicator */}
          <AnimatePresence>
            {phase === 'processing' && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-midnight-950" />
                </div>
                <div className="glass rounded-2xl rounded-bl-sm px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] text-ice-300/70 font-light">{lang.processing}</span>
                    <span className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-accent-teal"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
                        />
                      ))}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* bottom control dock */}
      <div className="fixed bottom-0 inset-x-0 z-20 pb-5 pt-10 bg-gradient-to-t from-midnight-950 via-midnight-950/95 to-transparent pointer-events-none">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pointer-events-auto">
          {/* editable transcription confirm bar */}
          <AnimatePresence>
            {editing && draft && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="glass rounded-2xl p-3.5 mb-3 flex items-center gap-3"
              >
                <Pencil className="w-4 h-4 text-accent-cyan shrink-0" />
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="flex-1 bg-transparent text-[14px] text-ice-50 outline-none"
                  aria-label="Edit your transcription"
                />
                <button
                  onClick={() => { setEditing(false); setDraft(''); }}
                  className="w-8 h-8 rounded-lg bg-ice-300/[0.06] flex items-center justify-center text-ice-300/60 hover:text-ice-50 transition-colors"
                  aria-label="Cancel"
                >
                  <X className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleSubmitQuestion(draft)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 text-[12.5px] font-semibold px-4 py-2 transition-transform hover:scale-[1.04] active:scale-95"
                >
                  <Check className="w-3.5 h-3.5" />
                  Send
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* status / error note */}
          <AnimatePresence>
            {statusNote && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                className="glass rounded-xl px-4 py-2.5 mb-3 flex items-start gap-2.5 border-amber-400/20"
              >
                <AlertTriangle className="w-4 h-4 text-amber-300/80 shrink-0 mt-0.5" />
                <p className="text-[12px] text-ice-200/80 leading-relaxed">{statusNote}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* status line + orb */}
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <ConversationOrb phase={phase} speaking={synth.speaking} />
            </div>

            <p className="text-[12.5px] text-ice-300/60 font-light mb-4 text-center min-h-[18px]">
              {statusText}
            </p>

            {/* primary controls */}
            <div className="flex items-center gap-3">
              {/* mic / stop listening */}
              <button
                onClick={phase === 'listening' ? stopListening : startListening}
                disabled={phase === 'processing'}
                className={cn(
                  'relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 disabled:opacity-40',
                  phase === 'listening'
                    ? 'bg-gradient-to-br from-accent-teal to-accent-blue shadow-[0_0_50px_rgba(41,121,255,0.6)]'
                    : 'glass hover:border-accent-teal/50',
                )}
                aria-label={phase === 'listening' ? 'Stop listening' : 'Start speaking'}
              >
                {phase === 'listening' && (
                  <>
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="absolute inset-0 rounded-full border border-accent-teal/50"
                        animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: (2 / 3) * i, ease: 'easeOut' }}
                      />
                    ))}
                  </>
                )}
                <Mic className={cn('w-6 h-6', phase === 'listening' ? 'text-midnight-950' : 'text-accent-teal')} strokeWidth={1.8} />
              </button>

              {/* stop speaking */}
              <button
                onClick={stopSpeaking}
                disabled={phase !== 'speaking'}
                className={cn(
                  'w-12 h-12 rounded-full glass flex items-center justify-center transition-all disabled:opacity-30',
                  phase === 'speaking' ? 'hover:border-accent-teal/50 text-ice-50' : 'text-ice-300/40',
                )}
                aria-label="Stop speaking"
              >
                <Square className="w-4 h-4" fill="currentColor" />
              </button>

              {/* mute / unmute */}
              <button
                onClick={synth.toggleMute}
                className={cn(
                  'w-12 h-12 rounded-full glass flex items-center justify-center transition-all hover:border-accent-teal/50',
                  synth.muted ? 'text-ice-300/40' : 'text-accent-teal',
                )}
                aria-label={synth.muted ? 'Unmute responses' : 'Mute responses'}
              >
                {synth.muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>

              {/* clear */}
              <button
                onClick={clearConversation}
                className="w-12 h-12 rounded-full glass flex items-center justify-center transition-all hover:border-accent-teal/50 text-ice-300/60 hover:text-ice-50"
                aria-label="Clear conversation"
              >
                <Trash2 className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* text input alternative */}
            <div className="mt-5 w-full max-w-xl">
              <div className="flex items-center gap-3 rounded-2xl glass px-4 py-3 focus-within:border-accent-teal/40 transition-colors">
                <MicOff className="w-4 h-4 text-ice-300/40 shrink-0" />
                <input
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { handleSubmitQuestion(textInput); setTextInput(''); } }}
                  placeholder="Or type your question here…"
                  className="flex-1 bg-transparent text-[14px] text-ice-50 placeholder:text-ice-300/40 outline-none"
                />
                <button
                  onClick={() => { handleSubmitQuestion(textInput); setTextInput(''); }}
                  disabled={!textInput.trim() || phase === 'processing' || phase === 'listening'}
                  className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center shrink-0 disabled:opacity-30 transition-shadow hover:shadow-[0_0_20px_rgba(41,121,255,0.5)]"
                  aria-label="Send text question"
                >
                  <Send className="w-4 h-4 text-midnight-950" />
                </button>
              </div>
              {!rec.supported && (
                <p className="mt-2 text-[11px] text-ice-300/40 text-center">
                  Voice input isn't supported in this browser — typing works everywhere.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* demo profile picker — visible until a profile is chosen */}
      {!demoProfile && (
        <div className="fixed inset-x-0 bottom-0 z-30 pb-5">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="glass rounded-3xl p-5 shadow-[0_20px_60px_rgba(3,7,18,0.6)]">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-accent-cyan" />
                  <p className="text-[13px] font-semibold text-ice-50">Try as a demo user</p>
                </div>
                <button
                  onClick={() => setDemoProfile({ ...DEMO_PROFILES[0], openingLine: '' })}
                  className="text-[11.5px] text-ice-300/60 hover:text-ice-50 underline underline-offset-2"
                >
                  Skip — ask my own question
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DEMO_PROFILES.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => { setDemoProfile(p); handleSubmitQuestion(p.openingLine); }}
                    className="group text-left rounded-2xl border border-ice-300/[0.09] bg-ice-300/[0.03] p-3.5 hover:border-accent-cyan/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="w-8 h-8 rounded-full bg-accent-teal/15 border border-accent-teal/25 text-[12px] font-semibold text-accent-teal flex items-center justify-center shrink-0">
                        {p.avatar}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-ice-50 truncate">{p.name}</p>
                        <p className="text-[10.5px] text-ice-300/50 truncate">{p.tagline}</p>
                      </div>
                      <Play className="w-3.5 h-3.5 text-accent-cyan ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-[11px] text-ice-300/45 font-light leading-snug line-clamp-2">{p.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <SchemeDetailView scheme={selectedScheme} onClose={() => setSelectedScheme(null)} />
    </div>
  );
}

function ConversationOrb({ phase, speaking }: { phase: Phase; speaking: boolean }) {
  const active = phase === 'listening' || speaking;
  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <motion.div
        className="absolute inset-0 rounded-full blur-xl"
        style={{ background: 'conic-gradient(from 0deg, rgba(41,121,255,0.4), rgba(110,231,255,0.2), rgba(56,189,248,0.35), rgba(41,121,255,0.4))' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="relative w-14 h-14 rounded-full glass flex items-center justify-center"
        animate={{ scale: active ? [1, 1.08, 1] : 1 }}
        transition={{ duration: 1.4, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
      >
        <div className="absolute inset-[2px] rounded-full bg-gradient-to-br from-midnight-700/90 to-midnight-900/95" />
        <Sparkles className="relative w-6 h-6 text-accent-teal" strokeWidth={1.6} />
      </motion.div>
    </div>
  );
}

function MessageBubble({ message, onViewScheme }: { message: Message; onViewScheme: (s: SchemeRecord) => void }) {
  const isUser = message.sender === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={cn('flex items-start gap-3', isUser ? 'justify-end' : 'justify-start')}
    >
      {!isUser && (
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center shrink-0 mt-0.5">
          <Sparkles className="w-4 h-4 text-midnight-950" />
        </div>
      )}
      <div className={cn('max-w-[85%] sm:max-w-[78%]', isUser && 'order-1')}>
        <div
          className={cn(
            'rounded-2xl px-5 py-3.5',
            isUser
              ? 'rounded-br-sm bg-accent-blue/15 border border-accent-blue/25'
              : 'rounded-bl-sm glass',
          )}
        >
          <p className="text-[14px] leading-relaxed text-ice-100/90 font-light">{message.text}</p>
        </div>

        {message.schemes && message.schemes.length > 0 && (
          <div className="mt-3 space-y-2.5">
            {message.schemes.map((s) => (
              <button
                key={s.id}
                onClick={() => onViewScheme(s)}
                className="group w-full text-left rounded-2xl border border-ice-300/[0.09] bg-ice-300/[0.03] p-4 hover:border-accent-teal/30 transition-colors"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-teal/10 border border-accent-teal/20 px-2.5 py-0.5 text-[10.5px] text-accent-teal">
                    {s.categoryId}
                  </span>
                  <span className="text-[10.5px] text-ice-300/40">{s.lastVerified}</span>
                </div>
                <p className="text-[14px] font-semibold text-ice-50 leading-tight">{s.name}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ice-300/55 font-light line-clamp-2">{s.description}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent-teal group-hover:gap-2.5 transition-all">
                  View details <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
      {isUser && (
        <div className="w-9 h-9 rounded-full bg-ice-300/10 border border-ice-300/15 flex items-center justify-center shrink-0 mt-0.5 text-[12px] font-semibold text-ice-100">
          A
        </div>
      )}
    </motion.div>
  );
}
