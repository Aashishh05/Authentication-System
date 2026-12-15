import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AuthShell } from '@/components/auth/AuthShell';
import { PasswordField } from '@/components/auth/PasswordField';
import { SubmitButton } from '@/components/auth/SubmitButton';
import { validateRegisterPassword, validateConfirm } from '@/utils/validators';
import api from '@/api/axios';

export const ResetPassword = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [fieldErrors, setFieldErrors] = useState<{ password?: string; confirm?: string }>({});
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<{ message: string; kind?: 'invalid' | 'network' | 'other' } | null>(null);
  const [success, setSuccess] = useState(false);
  const pwRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);

  useEffect(() => { pwRef.current?.focus(); }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const errs = {
      password: validateRegisterPassword(password) || undefined,
      confirm: validateConfirm(password, confirm) || undefined,
    };
    setTouched({ password: true, confirm: true });
    setFieldErrors(errs);
    if (errs.password) { pwRef.current?.focus(); return; }
    if (errs.confirm) { confirmRef.current?.focus(); return; }
    if (!token) { setFormError({ message: 'This reset link is invalid. Request a new one.', kind: 'invalid' }); return; }

    setLoading(true);
    try {
      await api.post(`/auth/reset-password/${token}`, { password });
      setSuccess(true);
      setTimeout(() => navigate('/login', { state: { registered: false }, replace: true }), 1200);
    } catch (err: any) {
      const status = err?.response?.status;
      const message = err?.response?.data?.message;
      if (!err?.response) setFormError({ message: 'Network error. Check your connection and try again.', kind: 'network' });
      else if (status === 400 || status === 404 || status === 410) setFormError({ message: message || 'This reset link is invalid or has expired.', kind: 'invalid' });
      else setFormError({ message: message || 'Something went wrong. Please try again.', kind: 'other' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell eyebrow="Set a new password">
      <h1 className="auth-title">Choose a new <span className="accent">password</span>.</h1>
      <p className="auth-sub">Make it strong and unique to keep your AgentForge account secure.</p>

      <div aria-live="polite" className="sr-only" />
      {formError && (
        <div className="auth-alert" role="alert" style={{ marginBottom: 16 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          <div>
            <div className="auth-alert-title">{formError.kind === 'invalid' ? 'Link problem' : formError.kind === 'network' ? 'Connection problem' : 'Could not reset password'}</div>
            <div>
              {formError.message}{' '}
              {formError.kind === 'invalid' && <Link className="auth-link accent" to="/forgot-password">Request a new link</Link>}
            </div>
          </div>
        </div>
      )}
      {success && (
        <div className="auth-alert info" role="status" style={{ marginBottom: 16, borderColor: 'rgba(61,220,151,.3)', background: 'rgba(61,220,151,.08)', color: '#d8fff0' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="m8 12 2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <div><div className="auth-alert-title">Password updated</div><div>Your password has been reset. Redirecting to sign in...</div></div>
        </div>
      )}

      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <PasswordField ref={pwRef} label="New password" name="new-password" autoComplete="new-password" placeholder="Create a new password" value={password} onChange={(e) => { setPassword(e.target.value); if (touched.password) setFieldErrors((p) => ({ ...p, password: validateRegisterPassword(e.target.value) || undefined })); if (touched.confirm) setFieldErrors((p) => ({ ...p, confirm: validateConfirm(e.target.value, confirm) || undefined })); }} onBlur={() => { setTouched((p) => ({ ...p, password: true })); setFieldErrors((p) => ({ ...p, password: validateRegisterPassword(password) || undefined })); }} error={touched.password ? fieldErrors.password : undefined} showStrength required />
        <PasswordField ref={confirmRef} label="Confirm new password" name="confirm-password" autoComplete="new-password" placeholder="Re-enter your new password" value={confirm} onChange={(e) => { setConfirm(e.target.value); if (touched.confirm) setFieldErrors((p) => ({ ...p, confirm: validateConfirm(password, e.target.value) || undefined })); }} onBlur={() => { setTouched((p) => ({ ...p, confirm: true })); setFieldErrors((p) => ({ ...p, confirm: validateConfirm(password, confirm) || undefined })); }} error={touched.confirm ? fieldErrors.confirm : undefined} required />
        <SubmitButton loading={loading} success={success} disabled={loading || success}>{success ? 'Password updated' : 'Reset password'}</SubmitButton>
        <p className="auth-footer" style={{ marginTop: 4 }}>
          <Link className="auth-link accent" to="/login">Back to sign in</Link>
        </p>
      </form>
    </AuthShell>
  );
};
