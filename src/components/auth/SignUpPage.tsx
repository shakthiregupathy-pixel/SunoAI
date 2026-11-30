import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { AuthLayout, AuthHeading, AuthError, DemoModeNotice, TextField, SubmitButton } from './AuthShared';
import { useAuth } from '@/lib/auth';
import { LANGUAGES } from '@/lib/languages';
import { STATES } from '@/lib/schemesData';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignUpPage() {
  const { isDemoMode, signUp } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [language, setLanguage] = useState('en');
  const [state, setState] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState(false);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    if (!EMAIL_RE.test(email.trim())) errs.email = 'Please enter a valid email address.';
    if (password.length < 8) {
      errs.password = 'Password must be at least 8 characters.';
    } else if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
      errs.password = 'Password must include at least one letter and one number.';
    }
    if (confirmPassword !== password) errs.confirmPassword = 'Passwords do not match.';
    if (!state) errs.state = 'Please choose your state.';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;
    setSubmitting(true);
    const { error } = await signUp({
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      preferredLanguage: language,
      state,
    });
    setSubmitting(false);
    if (error) {
      setFormError(error);
      return;
    }
    if (isDemoMode) {
      setCreated(true);
      window.setTimeout(() => navigate('/dashboard', { replace: true }), 900);
    } else {
      navigate('/dashboard', { replace: true });
    }
  };

  const selectCls =
    'w-full rounded-xl border border-ice-300/12 bg-midnight-800 text-ice-100 text-[14px] px-4 py-3.5 outline-none focus:border-accent-teal/50 transition-colors cursor-pointer';

  return (
    <AuthLayout
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-accent-teal hover:text-ice-50 font-medium transition-colors">
            Sign in
          </Link>
        </>
      }
    >
      <AuthHeading
        title="Create your account"
        subtitle="One account for saved schemes, conversation history and personalized recommendations."
      />

      {isDemoMode && (
        <div className="mb-5">
          <DemoModeNotice />
        </div>
      )}

      {created && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 rounded-xl border border-emerald-400/30 bg-emerald-400/[0.08] px-4 py-3 flex items-center gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          <p className="text-[12.5px] text-emerald-200">Account created! Taking you to your dashboard…</p>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {formError && <AuthError message={formError} />}

        <TextField
          id="signup-name"
          label="Full name"
          value={fullName}
          onChange={(v) => { setFullName(v); setFieldErrors((p) => ({ ...p, fullName: '' })); }}
          placeholder="e.g. Rahul Sharma"
          autoComplete="name"
          error={fieldErrors.fullName}
        />

        <TextField
          id="signup-email"
          label="Email address"
          type="email"
          value={email}
          onChange={(v) => { setEmail(v); setFieldErrors((p) => ({ ...p, email: '' })); }}
          placeholder="you@example.com"
          autoComplete="email"
          error={fieldErrors.email}
        />

        <TextField
          id="signup-password"
          label="Password"
          type="password"
          value={password}
          onChange={(v) => { setPassword(v); setFieldErrors((p) => ({ ...p, password: '' })); }}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          showToggle
          error={fieldErrors.password}
        />

        <TextField
          id="signup-confirm"
          label="Confirm password"
          type="password"
          value={confirmPassword}
          onChange={(v) => { setConfirmPassword(v); setFieldErrors((p) => ({ ...p, confirmPassword: '' })); }}
          placeholder="Repeat your password"
          autoComplete="new-password"
          showToggle
          error={fieldErrors.confirmPassword}
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="signup-lang" className="text-[12px] uppercase tracking-wider2 text-ice-300/50 font-semibold mb-2 block">
              Language
            </label>
            <select id="signup-lang" value={language} onChange={(e) => setLanguage(e.target.value)} className={selectCls}>
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>{l.native} ({l.label})</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="signup-state" className="text-[12px] uppercase tracking-wider2 text-ice-300/50 font-semibold mb-2 block">
              State
            </label>
            <select
              id="signup-state"
              value={state}
              onChange={(e) => { setState(e.target.value); setFieldErrors((p) => ({ ...p, state: '' })); }}
              className={selectCls}
            >
              <option value="">Choose state…</option>
              {STATES.filter((s) => s !== 'All India').map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {fieldErrors.state && <p className="mt-1.5 text-[11.5px] text-rose-300">{fieldErrors.state}</p>}
          </div>
        </div>

        <SubmitButton loading={submitting}>Create account</SubmitButton>
      </form>
    </AuthLayout>
  );
}
