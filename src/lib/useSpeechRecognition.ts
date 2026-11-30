import { useCallback, useEffect, useRef, useState } from 'react';
import type { SpeechRecognitionLike, SpeechRecognitionErrorEvent, SpeechRecognitionEvent } from '@/lib/speechTypes';

export type RecognitionState = 'idle' | 'listening' | 'error';

export interface UseSpeechRecognitionOptions {
  lang: string;
  onResult?: (finalTranscript: string) => void;
  onError?: (error: string) => void;
}

export interface UseSpeechRecognition {
  supported: boolean;
  state: RecognitionState;
  interimTranscript: string;
  finalTranscript: string;
  start: () => void;
  stop: () => void;
  reset: () => void;
}

export function useSpeechRecognition({ lang, onResult, onError }: UseSpeechRecognitionOptions): UseSpeechRecognition {
  const Ctor = typeof window !== 'undefined' ? window.SpeechRecognition ?? window.webkitSpeechRecognition : undefined;
  const supported = !!Ctor;

  const [state, setState] = useState<RecognitionState>('idle');
  const [interimTranscript, setInterim] = useState('');
  const [finalTranscript, setFinal] = useState('');

  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const onResultRef = useRef(onResult);
  const onErrorRef = useRef(onError);
  const manualStopRef = useRef(false);

  useEffect(() => { onResultRef.current = onResult; }, [onResult]);
  useEffect(() => { onErrorRef.current = onError; }, [onError]);

  // (Re)create the recognition instance whenever the language changes.
  useEffect(() => {
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = lang;
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    rec.onstart = () => {
      setState('listening');
      setInterim('');
      setFinal('');
    };

    rec.onresult = (ev: SpeechRecognitionEvent) => {
      let interim = '';
      let final = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const res = ev.results[i];
        const text = res.item(0)?.transcript ?? '';
        if (res.isFinal) final += text;
        else interim += text;
      }
      if (interim) setInterim(interim);
      if (final) {
        setFinal((prev) => (prev + final).trim());
        setInterim('');
      }
      if (final && onResultRef.current) {
        onResultRef.current(final.trim());
      }
    };

    rec.onerror = (ev: SpeechRecognitionErrorEvent) => {
      setState('error');
      setInterim('');
      onErrorRef.current?.(ev.error);
    };

    rec.onend = () => {
      setState((prev) => (prev === 'listening' ? 'idle' : prev));
      setInterim('');
    };

    recRef.current = rec;
    return () => {
      manualStopRef.current = true;
      try { rec.abort(); } catch { /* noop */ }
      recRef.current = null;
    };
  }, [Ctor, lang]);

  const start = useCallback(() => {
    if (!recRef.current) return;
    manualStopRef.current = false;
    setInterim('');
    setFinal('');
    try {
      recRef.current.start();
    } catch {
      // start() throws if already started; ignore.
    }
  }, []);

  const stop = useCallback(() => {
    if (!recRef.current) return;
    manualStopRef.current = true;
    try { recRef.current.stop(); } catch { /* noop */ }
    setState('idle');
  }, []);

  const reset = useCallback(() => {
    setInterim('');
    setFinal('');
    setState('idle');
  }, []);

  return { supported, state, interimTranscript, finalTranscript, start, stop, reset };
}
