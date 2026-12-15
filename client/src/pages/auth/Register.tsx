import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthShell } from '@/components/auth/AuthShell';
import { TextField } from '@/components/auth/TextField';
import { PasswordField } from '@/components/auth/PasswordField';
import { SubmitButton } from '@/components/auth/SubmitButton';
import { validateEmail, validateName, validateRegisterPassword, validateConfirm } from '@/utils/validators';
import api from '@/api/axios';

type LocationState = { from?: string; email?: string } | null;

export const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as LocationState) || null;

  const [name, setName] = useState('');
  const [email, setEmail] = useState(state?.email || '');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<{ message: string; code?: number } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; password?: string; confirm?: string; terms?: string }>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [success, setSuccess] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);

  useEffect(() => { nameRef.current?.focus(); }, []);

  const setField = (field: string, value: string) => {
    if (field === 'name') { setName(value); if (touched.name) setFieldErrors((p) => ({ ...p, name: validateName(value) || undefined })); }
    if (field === 'email') { setEmail(value); if (touched.email) setFieldErrors((p) => ({ ...p, email: validateEmail(value) || undefined })); }
    if (field === 'password') {
      setPassword(value);
      if (touched.password) setFieldErrors((p) => ({ ...p, password: validateRegisterPassword(value) || undefined }));
      if (touched.confirm) setFieldErrors((p) => ({ ...p, confirm: validateConfirm(value, confirm) || undefined }));
    }
    if (field === 'confirm') { setConfirm(value); if (touched.confirm) setFieldErrors((p) => ({ ...p, confirm: validateConfirm(password, value) || undefined })); }
  };

  const blur = (field: string) => {
    setTouched((p) => ({ ...p, [field]: true }));
    if (field === 'name') setFieldErrors((p) => ({ ...p, name: validateName(name) || undefined }));
    if (field === 'email') setFieldErrors((p) => ({ ...p, email: validateEmail(email) || undefined }));
    if (field === 'password') setFieldErrors((p) => ({ ...p, password: validateRegisterPassword(password) || undefined }));
    if (field === 'confirm') setFieldErrors((p) => ({ ...p, confirm: validateConfirm(password, confirm) || undefined }));
  };

  const validate = () => {
    const errs: { name?: string; email?: string; password?: string; confirm?: string; terms?: string } = {};
    const n = validateName(name); if (n) errs.name = n;
    const em = validateEmail(email); if (em) errs.email = em;
    const pw = validateRegisterPassword(password); if (pw) errs.password = pw;
    const c = validateConfirm(password, confirm); if (c) errs.confirm = c;
    if (!terms) errs.terms = 'You must accept the terms to continue.';
    return errs;
  };

  const focusFirstError = (errs: typeof fieldErrors) => {
    if (errs.name) nameRef.current?.focus();
    else if (errs.email) emailRef.current?.focus();
    else if (errs.password) passwordRef.current?.focus();
    else if (errs.confirm) confirmRef.current?.focus();
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const errs = validate();
    setFieldErrors(errs);
    setTouched({ name: true, email: true, password: true, confirm: true, terms: true });
    if (Object.keys(errs).length > 0) { focusFirstError(errs); return; }
    setLoading(true);
    try {
      await api.post('/auth/register', { name: name.trim(), email: email.trim(), password });
      setSuccess(true);
      setTimeout(() => {
        navigate('/login', { state: { email: email.trim(), from: state?.from, registered: true }, replace: true });
      }, 900);
    } catch (err: any) {
      const status = err?.response?.status;
      const data = err?.response?.data;
      if (status === 409) {
        setFieldErrors((p) => ({ ...p, email: 'This email already has an account.' }));
        setFormError({ message: 'This email already has an account.', code: 409 });
        emailRef.current?.focus();
      } else if (status === 400 || status === 422) {
        const serverErrors = data?.errors || {};
        const mapped: typeof fieldErrors = {};
        (['name', 'email', 'password'] as const).forEach((k) => {
          const v = serverErrors[k];
          if (v) mapped[k] = Array.isArray(v) ? v[0] : String(v);
        });
        if (Object.keys(mapped).length) { setFieldErrors((p) => ({ ...p, ...mapped })); focusFirstError(mapped); }
        else setFormError({ message: data?.message || 'Please check your details and try again.', code: status });
      } else if (status === 429) {
        setFormError({ message: 'Too many attempts. Please try again later.', code: 429 });
      } else if (!err?.response) {
        setFormError({ message: 'Network error. Check your connection and try again.', code: 0 });
      } else {
        setFormError({ message: data?.message || 'Something went wrong. Please try again.', code: status });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell eyebrow="Get started">
      <h1 className="auth-title">Create your <span className="accent">AgentForge</span> account.</h1>
      <p className="auth-sub">Start building and running AI agents in minutes.</p>

      <div className="auth-segment" data-active="register" role="tablist" aria-label="Authentication mode">
        <span className="auth-segment-indicator" aria-hidden="true" />
        <button type="button" role="tab" aria-selected="false" className="auth-segment-btn" onClick={() => navigate('/login', { state: { from: state?.from, email: email.trim() || undefined } })}>
          Log in
        </button>
        <button type="button" role="tab" aria-selected="true" className="auth-segment-btn">Create account</button>
      </div>

      <div aria-live="polite" className="sr-only" />
      {formError && (
        <div className="auth-alert" role="alert" style={{ marginBottom: 16 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          <div>
            <div className="auth-alert-title">{formError.code === 409 ? 'Account already exists' : formError.code === 0 ? 'Connection problem' : 'Could not create account'}</div>
            <div>
              {formError.message}{' '}
              {formError.code === 409 && (
                <Link className="inline-link" to="/login" state={{ email: email.trim(), from: state?.from }} style={{ color: 'inherit', textDecoration: 'underline' }}>
                  Log in instead
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <TextField ref={nameRef} label="Full name" name="name" type="text" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setField('name', e.target.value)} onBlur={() => blur('name')} error={touched.name ? fieldErrors.name : undefined} required />
        <TextField ref={emailRef} label="Email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@company.com" value={email} onChange={(e) => setField('email', e.target.value)} onBlur={() => blur('email')} error={touched.email ? fieldErrors.email : undefined} required />
        <PasswordField ref={passwordRef} label="Password" name="password" autoComplete="new-password" placeholder="Create a password" value={password} onChange={(e) => setField('password', e.target.value)} onBlur={() => blur('password')} error={touched.password ? fieldErrors.password : undefined} showStrength required />
        <PasswordField ref={confirmRef} label="Confirm password" name="confirm-password" autoComplete="new-password" placeholder="Re-enter your password" value={confirm} onChange={(e) => setField('confirm', e.target.value)} onBlur={() => blur('confirm')} error={touched.confirm ? fieldErrors.confirm : undefined} required />
        <div className="auth-field" style={{ gap: 6 }}>
          <label className="auth-check" style={{ alignItems: 'flex-start' }}>
            <input type="checkbox" checked={terms} onChange={(e) => { setTerms(e.target.checked); if (touched.terms) setFieldErrors((p) => ({ ...p, terms: e.target.checked ? undefined : 'You must accept the terms to continue.' })); }} name="terms" style={{ marginTop: 2 }} />
            <span>
              I agree to the <span style={{ color: 'var(--text)' }}>Terms</span> and <span style={{ color: 'var(--text)' }}>Privacy Policy</span>.
            </span>
          </label>
          {touched.terms && fieldErrors.terms && <div className="auth-meta error" role="status" aria-live="polite"><span>{fieldErrors.terms}</span></div>}
        </div>
        <SubmitButton loading={loading} success={success} disabled={loading || success}>
          {success ? 'Account created' : 'Create account'}
        </SubmitButton>
      </form>

      <p className="auth-footer">
        Already have an account?{' '}
        <Link className="auth-link accent" to="/login" state={{ from: state?.from, email: email.trim() || undefined }}>Sign in</Link>
      </p>
    </AuthShell>
  );
};
