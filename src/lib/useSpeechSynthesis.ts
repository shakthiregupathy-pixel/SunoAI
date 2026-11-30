import { useCallback, useEffect, useRef, useState } from 'react';
import { loadSettings } from '@/lib/storage';

export interface UseSpeechSynthesis {
  supported: boolean;
  speaking: boolean;
  muted: boolean;
  speak: (text: string, lang: string) => void;
  stop: () => void;
  toggleMute: () => void;
}

export function useSpeechSynthesis(): UseSpeechSynthesis {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [speaking, setSpeaking] = useState(false);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);

  useEffect(() => { mutedRef.current = muted; }, [muted]);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback((text: string, lang: string) => {
    if (!supported || mutedRef.current || !text) return;
    const settings = loadSettings();
    if (!settings.voiceEnabled) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = settings.speechRate;
    u.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
    if (match) u.voice = match;

    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
  }, [supported]);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      if (next && supported) window.speechSynthesis.cancel();
      return next;
    });
  }, [supported]);

  useEffect(() => {
    if (!supported) return;
    const load = () => window.speechSynthesis.getVoices();
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, [supported]);

  useEffect(() => {
    if (!supported) return;
    return () => { window.speechSynthesis.cancel(); };
  }, [supported]);

  return { supported, speaking, muted, speak, stop, toggleMute };
}
