// Shared layout + form controls for the sign-in / sign-up pages.

import type { ReactNode } from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { AudioLines, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { Starfield } from '@/components/Starfield';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

export function AuthLayout({
  children,
  footer,
}: {
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-midnight text-ice-50 antialiased overflow-x-hidden">
      <Starfield className="opacity-40" />
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[130vw] sm:w-[90vw] max-w-5xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.12),transparent_62%)] blur-3xl pointer-events-none" />
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="w-full max-w-md"
        >
          {/* logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center shadow-[0_0_36px_rgba(41,121,255,0.45)]">
              <AudioLines className="w-7 h-7 text-midnight-950" strokeWidth={2} />
            </div>
            <span className="mt-4 font-display text-2xl tracking-wide text-ice-50">
              SUNO <span className="text-accent-teal">AI</span>
            </span>
            <p className="mt-1.5 text-[12px] tracking-wider2 uppercase text-ice-300/45 font-semibold">
              Your voice to government schemes
            </p>
          </div>

          <div className="glass rounded-3xl p-7 sm:p-8 shadow-[0_30px_80px_rgba(3,7,18,0.6)]">
            {children}
          </div>

          <div className="mt-6 text-center text-[13px] text-ice-300/60">{footer}</div>
        </motion.div>
      </div>
    </div>
  );
}

export function AuthHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6">
      <h1 className="font-display text-3xl tracking-tight text-ice-50">{title}</h1>
      <p className="mt-2 text-[13.5px] leading-relaxed text-ice-300/60 font-light">{subtitle}</p>
    </div>
  );
}

export function AuthError({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-rose-400/30 bg-rose-400/[0.08] px-4 py-3 flex items-start gap-2.5"
      role="alert"
    >
      <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
      <p className="text-[12.5px] leading-relaxed text-rose-200">{message}</p>
    </motion.div>
  );
}

export function DemoModeNotice() {
  return (
    <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.07] px-4 py-3">
      <p className="text-[11.5px] leading-relaxed text-amber-200/90">
        <span className="font-semibold">Local demo mode.</span> Accounts and data are stored only
        in this browser and are not protected server-side. Connect Supabase credentials for
        production authentication.
      </p>
    </div>
  );
}

interface TextFieldProps {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'password';
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  autoComplete?: string;
  showToggle?: boolean;
}

export function TextField({
  id, label, type = 'text', value, onChange, placeholder, error, autoComplete, showToggle,
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const inputType = showToggle && visible ? 'text' : type;

  return (
    <div>
      <label htmlFor={id} className="text-[12px] uppercase tracking-wider2 text-ice-300/50 font-semibold mb-2 block">
        {label}
      </label>
      <div
        className={cn(
          'flex items-center gap-3 rounded-xl border px-4 py-3.5 transition-colors duration-300',
          error
            ? 'border-rose-400/50 bg-rose-400/[0.04]'
            : focused
              ? 'border-accent-teal/50 bg-accent-teal/[0.04]'
              : 'border-ice-300/12 bg-ice-300/[0.03]',
        )}
      >
        <input
          id={id}
          type={inputType}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent text-[14px] text-ice-50 placeholder:text-ice-300/40 outline-none"
        />
        {showToggle && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="text-ice-300/50 hover:text-ice-50 transition-colors shrink-0"
          >
            {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-[11.5px] text-rose-300">{error}</p>}
    </div>
  );
}

export function SubmitButton({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={cn(
        'w-full rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 font-semibold text-[14px] py-3.5',
        'shadow-[0_0_28px_rgba(41,121,255,0.3)] hover:shadow-[0_0_40px_rgba(41,121,255,0.5)]',
        'transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:pointer-events-none',
      )}
    >
      {loading ? 'Please wait…' : children}
    </button>
  );
}
