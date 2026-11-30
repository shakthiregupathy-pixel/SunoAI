import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Mail, Lock, User, AudioLines } from 'lucide-react';

type Mode = 'signin' | 'signup';

export function AuthModal({ open, onClose, mode, onSuccess }: { open: boolean; onClose: () => void; mode: Mode; onSuccess?: () => void }) {
  const isSignUp = mode === 'signup';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-midnight-950/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative glass rounded-3xl w-full max-w-md p-7 sm:p-8 shadow-[0_30px_80px_rgba(3,7,18,0.6)]"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-ice-300/[0.06] flex items-center justify-center text-ice-300/70 hover:text-ice-50 hover:bg-ice-300/[0.1] transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-1">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center">
                <AudioLines className="w-4.5 h-4.5 text-midnight-950" strokeWidth={2} />
              </div>
              <span className="font-display text-lg tracking-wide text-ice-50">SUNO <span className="text-accent-teal">AI</span></span>
            </div>

            <h2 className="mt-5 font-display text-3xl tracking-tight text-ice-50">
              {isSignUp ? 'Create your account' : 'Welcome back'}
            </h2>
            <p className="mt-2 text-[13.5px] text-ice-300/60 font-light">
              {isSignUp ? 'Start discovering schemes with your voice.' : 'Sign in to continue your conversation.'}
            </p>

            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => { e.preventDefault(); onSuccess ? onSuccess() : onClose(); }}
            >
              {isSignUp && (
                <Field icon={User} type="text" placeholder="Full name" />
              )}
              <Field icon={Mail} type="email" placeholder="Email address" />
              <Field icon={Lock} type="password" placeholder="Password" />

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 font-semibold text-[14px] py-3.5 shadow-[0_0_28px_rgba(41,121,255,0.3)] hover:shadow-[0_0_40px_rgba(41,121,255,0.5)] transition-shadow duration-300"
              >
                {isSignUp ? 'Create account' : 'Sign in'}
              </button>
            </form>

            <p className="mt-5 text-center text-[12px] text-ice-300/50">
              {isSignUp ? 'Already have an account? ' : 'New to SUNO? '}
              <span className="text-accent-teal">{isSignUp ? 'Sign in instead' : 'Create one for free'}</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ icon: Icon, type, placeholder }: { icon: typeof Mail; type: string; placeholder: string }) {
  const [focus, setFocus] = useState(false);
  return (
    <div className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 transition-colors duration-300 ${focus ? 'border-accent-teal/50 bg-accent-teal/[0.04]' : 'border-ice-300/12 bg-ice-300/[0.03]'}`}>
      <Icon className={`w-4 h-4 shrink-0 transition-colors ${focus ? 'text-accent-teal' : 'text-ice-300/50'}`} />
      <input
        type={type}
        placeholder={placeholder}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        className="w-full bg-transparent text-[14px] text-ice-50 placeholder:text-ice-300/40 outline-none"
      />
    </div>
  );
}
