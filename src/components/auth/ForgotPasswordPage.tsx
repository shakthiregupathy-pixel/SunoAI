import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { AuthLayout, AuthHeading, AuthError, TextField, SubmitButton } from './AuthShared';
import { useAuth } from '@/lib/auth';

export function ForgotPasswordPage() {
  const { resetPassword, isDemoMode } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Please enter the email address on your account.');
      return;
    }
    setSubmitting(true);
    const { error: err, sent: ok } = await resetPassword(email.trim());
    setSubmitting(false);
    if (err) {
      setError(err);
      return;
    }
    if (ok) setSent(true);
  };

  return (
    <AuthLayout
      footer={
        <>
          Remembered your password?{' '}
          <Link to="/login" className="text-accent-teal hover:text-ice-50 font-medium transition-colors">
            Sign in
          </Link>
        </>
      }
    >
      <AuthHeading
        title="Reset your password"
        subtitle="Enter your account email and we'll send you a reset link."
      />

      {sent ? (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/[0.08] px-4 py-4 flex items-start gap-3">
          <MailCheck className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
          <p className="text-[13px] leading-relaxed text-emerald-100/90">
            If an account exists for <span className="font-semibold">{email.trim()}</span>, a password
            reset link is on its way. Check your inbox (and spam folder).
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {error && <AuthError message={error} />}
          {isDemoMode && (
            <p className="text-[12px] leading-relaxed text-amber-200/90 rounded-xl border border-amber-400/25 bg-amber-400/[0.07] px-4 py-3">
              Password reset by email is unavailable in local demo mode.
            </p>
          )}
          <TextField
            id="forgot-email"
            label="Email address"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
            autoComplete="email"
          />
          <SubmitButton loading={submitting}>Send reset link</SubmitButton>
        </form>
      )}
    </AuthLayout>
  );
}
