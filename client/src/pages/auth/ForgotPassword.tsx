import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthShell } from '@/components/auth/AuthShell';
import { TextField } from '@/components/auth/TextField';
import { SubmitButton } from '@/components/auth/SubmitButton';
import { validateEmail } from '@/utils/validators';
import api from '@/api/axios';

export const ForgotPassword = () => {
  const location = useLocation();
  const state = (location.state as { email?: string } | null) || null;
  const [email, setEmail] = useState(state?.email || '');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const emailRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => { emailRef.current?.focus(); }, []);
  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current); }, []);

  const startCooldown = () => {
    setCooldown(30);
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setCooldown((c) => {
        if (c <= 1) { if (timerRef.current) window.clearInterval(timerRef.current); timerRef.current = null; return 0; }
        return c - 1;
      });
    }, 1000);
  };

  const send = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setFormError(null);
    const err = validateEmail(email);
    setTouched(true);
    setError(err || undefined);
    if (err) { emailRef.current?.focus(); return; }
    if (cooldown > 0) return;
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', { email: email.trim() });
      setSubmitted(true);
      startCooldown();
    } catch (err: any) {
      // For security, still show generic confirmation on most cases; only show network/server banner when truly unusable
      if (!err?.response) {
        setFormError('Network error. Check your connection and try again.');
      } else {
        // keep generic to avoid enumeration
        setSubmitted(true);
        startCooldown();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell eyebrow="Password recovery">
      <h1 className="auth-title">Reset your <span className="accent">password</span>.</h1>
      <p className="auth-sub">Enter your email and we&apos;ll send a reset link if an account exists.</p>

      <div aria-live="polite" className="sr-only" />
      {formError && (
        <div className="auth-alert" role="alert" style={{ marginBottom: 16 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          <div><div className="auth-alert-title">Could not send link</div><div>{formError}</div></div>
        </div>
      )}

      {submitted ? (
        <div className="auth-form">
          <div className="auth-alert info" role="status">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="m8 12 2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <div>
              <div className="auth-alert-title">Check your email</div>
              <div>If an account exists for <span style={{ color: 'var(--text)' }}>{email.trim()}</span>, we&apos;ve sent a password reset link.</div>
            </div>
          </div>
          <button type="button" className="auth-btn auth-btn-secondary" onClick={() => send()} disabled={loading || cooldown > 0} style={{ width: '100%' }}>
            {loading ? <><span className="auth-spinner light" aria-hidden="true" /><span>Sending...</span></> : cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend link'}
          </button>
          <Link className="auth-btn auth-btn-primary" to="/login" state={{ email: email.trim() }} style={{ textDecoration: 'none' }}>
            <span className="auth-btn-inner">Back to sign in</span>
            <span className="auth-btn-arrow" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
          </Link>
        </div>
      ) : (
        <form className="auth-form" onSubmit={send} noValidate>
          <TextField
            ref={emailRef}
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (touched) setError(validateEmail(e.target.value) || undefined); }}
            onBlur={() => { setTouched(true); setError(validateEmail(email) || undefined); }}
            error={touched ? error : undefined}
            required
          />
          <SubmitButton loading={loading} disabled={loading}>Send reset link</SubmitButton>
          <p className="auth-footer" style={{ marginTop: 4 }}>
            Remembered it? <Link className="auth-link accent" to="/login" state={{ email: email.trim() || undefined }}>Back to sign in</Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
};
