import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout, AuthHeading, AuthError, DemoModeNotice, TextField, SubmitButton } from './AuthShared';
import { useAuth } from '@/lib/auth';

export function SignInPage() {
  const { isDemoMode, signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }
    setSubmitting(true);
    const { error: err } = await signIn(email.trim(), password);
    setSubmitting(false);
    if (err) {
      setError(err);
      return;
    }
    navigate('/dashboard', { replace: true });
  };

  return (
    <AuthLayout
      footer={
        <>
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="text-accent-teal hover:text-ice-50 font-medium transition-colors">
            Create account
          </Link>
        </>
      }
    >
      <AuthHeading
        title="Welcome back!"
        subtitle="Sign in to discover government benefits made for you."
      />

      {isDemoMode && (
        <div className="mb-5">
          <DemoModeNotice />
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {error && <AuthError message={error} />}

        <TextField
          id="signin-email"
          label="Email address"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="you@example.com"
          autoComplete="email"
        />

        <TextField
          id="signin-password"
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="Your password"
          autoComplete="current-password"
          showToggle
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 rounded accent-[#2979FF]"
            />
            <span className="text-[12.5px] text-ice-300/70">Remember me</span>
          </label>
          <Link
            to="/forgot-password"
            className="text-[12.5px] text-accent-teal hover:text-ice-50 transition-colors"
          >
            Forgot password?
          </Link>
        </div>

        <SubmitButton loading={submitting}>Sign In</SubmitButton>
      </form>
    </AuthLayout>
  );
}
