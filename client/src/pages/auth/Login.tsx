import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthShell } from '@/components/auth/AuthShell';
import { TextField } from '@/components/auth/TextField';
import { PasswordField } from '@/components/auth/PasswordField';
import { SubmitButton } from '@/components/auth/SubmitButton';
import { useAuth } from '@/hooks/useAuth';
import { validateEmail } from '@/utils/validators';
import api from '@/api/axios';

type LocationState = { from?: string; email?: string; reason?: string; registered?: boolean } | null;

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();
  const state = (location.state as LocationState) || null;

  const [email, setEmail] = useState(state?.email || '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<{ message: string; code?: number; retryAfter?: number } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({});
  const [notice, setNotice] = useState<string | null>(
    state?.registered ? 'Account created. Check your email to verify, then sign in.' :
    state?.reason === 'session-expired' ? 'Your session expired. Please sign in again.' : null
  );
  const [mfa, setMfa] = useState<{ challengeToken: string } | null>(null);
  const [mfaCode, setMfaCode] = useState('');
  const [resendStatus, setResendStatus] = useState<string | null>(null);
  const [resending, setResending] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isAuthenticated && user) {
      const dest = (state?.from && typeof state.from === 'string') ? state.from : (user.role === 'admin' ? '/admin' : '/dashboard');
      navigate(dest, { replace: true });
    }
  }, [isAuthenticated, user, navigate, state?.from]);

  useEffect(() => { emailRef.current?.focus(); }, []);

  const destination = useMemo(() => {
    const from = state?.from;
    if (from && typeof from === 'string') return from;
    return null;
  }, [state?.from]);

  const validate = () => {
    const errs: { email?: string; password?: string } = {};
    const emailErr = validateEmail(email);
    if (emailErr) errs.email = emailErr;
    if (!password) errs.password = 'Password is required.';
    return errs;
  };

  const onBlurEmail = () => {
    setTouched((t) => ({ ...t, email: true }));
    setFieldErrors((e) => ({ ...e, email: validateEmail(email) || undefined }));
  };
  const onBlurPassword = () => {
    setTouched((t) => ({ ...t, password: true }));
    setFieldErrors((e) => ({ ...e, password: password ? undefined : 'Password is required.' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    setResendStatus(null);
    const errs = validate();
    setFieldErrors(errs);
    setTouched({ email: true, password: true });
    if (Object.keys(errs).length > 0) {
      if (errs.email) emailRef.current?.focus();
      else passwordRef.current?.focus();
      return;
    }
    setLoading(true);
    setFormError(null);
    try {
      const res = await api.post('/auth/login', { email: email.trim(), password });
      const data = res.data;
      if (data?.mfaRequired && data?.challengeToken) {
        setMfa({ challengeToken: data.challengeToken });
        setLoading(false);
        return;
      }
      // success - store token and hydrate via /me
      if (data?.accessToken) {
        sessionStorage.setItem('access_token', data.accessToken);
      }
      // hydrate
      const meRes = await api.get('/auth/me');
      const meUser = meRes.data?.user;
      // dispatch through window reload-safe path: use store directly
      const { store } = await import('@/store');
      const { setAuthenticated } = await import('@/store/authSlice');
      if (meUser) {
        store.dispatch(setAuthenticated({ user: meUser }));
      } else if (data?.user) {
        store.dispatch(setAuthenticated({ user: data.user }));
      }
      const role = meUser?.role || data?.user?.role;
      const dest = destination || (role === 'admin' ? '/admin' : '/dashboard');
      navigate(dest, { replace: true });
    } catch (err: any) {
      const status = err?.response?.status;
      const data = err?.response?.data;
      if (status === 401) {
        setFormError({ message: 'Email or password is incorrect.', code: 401 });
        setPassword('');
        setTimeout(() => passwordRef.current?.focus(), 0);
      } else if (status === 403) {
        setFormError({ message: 'Verify your email to continue.', code: 403 });
      } else if (status === 423 || status === 429) {
        const retry = data?.retryAfter;
        setFormError({ message: retry ? `Too many attempts. Try again in ${retry} seconds.` : 'Too many attempts. Please try again later.', code: status, retryAfter: retry });
      } else if (status === 400 || status === 422) {
        const serverErrors = data?.errors || {};
        const mapped: { email?: string; password?: string } = {};
        if (serverErrors.email) mapped.email = Array.isArray(serverErrors.email) ? serverErrors.email[0] : String(serverErrors.email);
        if (serverErrors.password) mapped.password = Array.isArray(serverErrors.password) ? serverErrors.password[0] : String(serverErrors.password);
        if (Object.keys(mapped).length) {
          setFieldErrors(mapped);
          if (mapped.email) emailRef.current?.focus(); else passwordRef.current?.focus();
        } else {
          setFormError({ message: data?.message || 'Please check your details and try again.', code: status });
        }
      } else if (!err?.response) {
        setFormError({ message: 'Network error. Check your connection and try again.', code: 0 });
      } else {
        setFormError({ message: 'Something went wrong. Please try again.', code: status });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleMfaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mfa || !mfaCode.trim()) return;
    setLoading(true);
    setFormError(null);
    try {
      // Backend exposes /api/mfa/challenge (public) for MFA login completion
      const res = await api.post('/mfa/challenge', { challengeToken: mfa.challengeToken, code: mfaCode.trim() });
      const data = res.data;
      if (data?.accessToken) sessionStorage.setItem('access_token', data.accessToken);
      const meRes = await api.get('/auth/me');
      const meUser = meRes.data?.user || data?.user;
      const { store } = await import('@/store');
      const { setAuthenticated } = await import('@/store/authSlice');
      if (meUser) store.dispatch(setAuthenticated({ user: meUser }));
      const dest = destination || (meUser?.role === 'admin' ? '/admin' : '/dashboard');
      navigate(dest, { replace: true });
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Verification failed. Check the code and try again.';
      setFormError({ message: msg, code: err?.response?.status });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setResendStatus(null);
    try {
      await api.post('/auth/resend-verification', { email: email.trim() });
      setResendStatus('If an account exists, a verification link has been sent.');
    } catch {
      // endpoint may not exist on backend; show generic
      setResendStatus('If an account exists, a verification link has been sent.');
    } finally {
      setResending(false);
    }
  };

  if (mfa) {
    return (
      <AuthShell eyebrow="Two-factor verification">
        <h1 className="auth-title">Confirm itâ€™s <span className="accent">you</span>.</h1>
        <p className="auth-sub">Enter the 6-digit code from your authenticator app to finish signing in.</p>
        <div aria-live="polite" className="sr-only" />
        {formError && (
          <div className="auth-alert" role="alert" style={{ marginBottom: 16 }} ref={alertRef}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
            <div><div className="auth-alert-title">Couldnâ€™t verify code</div><div>{formError.message}</div></div>
          </div>
        )}
        <form className="auth-form" onSubmit={handleMfaSubmit} noValidate>
          <TextField
            label="Authentication code"
            name="mfa-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="000000"
            value={mfaCode}
            onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, '').slice(0, 8))}
            required
          />
          <SubmitButton loading={loading} disabled={loading || mfaCode.trim().length < 6}>Verify and sign in</SubmitButton>
          <button type="button" className="auth-btn auth-btn-secondary" onClick={() => { setMfa(null); setMfaCode(''); setFormError(null); }} style={{ width: '100%' }}>
            Back to sign in
          </button>
        </form>
      </AuthShell>
    );
  }

  return (
    <AuthShell eyebrow="Welcome back">
      <h1 className="auth-title">Welcome back to <span className="accent">your agents</span>.</h1>
      <p className="auth-sub">Sign in to build, run, and automate with AgentForge.</p>

      <div className="auth-segment" data-active="login" role="tablist" aria-label="Authentication mode">
        <span className="auth-segment-indicator" aria-hidden="true" />
        <button type="button" role="tab" aria-selected="true" className="auth-segment-btn" onClick={() => {}}>
          Log in
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="false"
          className="auth-segment-btn"
          onClick={() => navigate('/register', { state: { from: state?.from, email: email.trim() || undefined } })}
        >
          Create account
        </button>
      </div>

      <div aria-live="polite" className="sr-only" id="login-live" />
      {notice && (
        <div className="auth-alert info" role="status" style={{ marginBottom: 16 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          <div>{notice}</div>
        </div>
      )}
      {formError && (
        <div className="auth-alert" role="alert" style={{ marginBottom: 16 }} ref={alertRef}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          <div>
            <div className="auth-alert-title">
              {formError.code === 401 ? 'Sign in failed' : formError.code === 403 ? 'Email not verified' : formError.code === 0 ? 'Connection problem' : 'Couldnâ€™t sign in'}
            </div>
            <div>
              {formError.message}{' '}
              {formError.code === 403 && (
                <button type="button" className="inline-link" onClick={handleResend} disabled={resending}>
                  {resending ? 'Sending...' : 'Resend link'}
                </button>
              )}
              {formError.code === 0 && (
                <button type="button" className="inline-link" onClick={() => setFormError(null)}>Dismiss</button>
              )}
            </div>
            {resendStatus && <div style={{ marginTop: 6, color: 'var(--text-2)' }}>{resendStatus}</div>}
          </div>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <TextField
          ref={emailRef}
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (touched.email) setFieldErrors((p) => ({ ...p, email: validateEmail(e.target.value) || undefined }));
          }}
          onBlur={onBlurEmail}
          error={touched.email ? fieldErrors.email : undefined}
          required
        />
        <PasswordField
          ref={passwordRef}
          label="Password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (touched.password) setFieldErrors((p) => ({ ...p, password: e.target.value ? undefined : 'Password is required.' }));
          }}
          onBlur={onBlurPassword}
          error={touched.password ? fieldErrors.password : undefined}
          required
        />
        <div className="auth-row">
          <label className="auth-check">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} name="remember" />
            <span>Remember me</span>
          </label>
          <Link className="auth-link" to="/forgot-password" state={{ email: email.trim() || undefined }}>
            Forgot password?
          </Link>
        </div>

        <SubmitButton loading={loading} disabled={loading}>
          Sign in
        </SubmitButton>
      </form>

      <p className="auth-footer">
        Don&apos;t have an account?{' '}
        <Link className="auth-link accent" to="/register" state={{ from: state?.from, email: email.trim() || undefined }}>
          Create one
        </Link>
      </p>
    </AuthShell>
  );
};

