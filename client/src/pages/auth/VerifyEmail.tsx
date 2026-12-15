import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AuthShell } from '@/components/auth/AuthShell';
import { TextField } from '@/components/auth/TextField';
import { SubmitButton } from '@/components/auth/SubmitButton';
import { validateEmail } from '@/utils/validators';
import api from '@/api/axios';

type Status = 'loading' | 'success' | 'error';

export const VerifyEmail = () => {
  const { token } = useParams<{ token: string }>();
  const [status, setStatus] = useState<Status>('loading');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMsg, setResendMsg] = useState<string | null>(null);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    const run = async () => {
      if (!token) { setStatus('error'); setMessage('This verification link is missing or invalid.'); return; }
      try {
        await api.get(`/auth/verify-email/${token}`);
        setStatus('success');
        setMessage('Your email has been verified. You can now sign in.');
      } catch (err: any) {
        setStatus('error');
        setMessage(err?.response?.data?.message || 'This verification link is invalid or has expired.');
      }
    };
    run();
  }, [token]);

  const resend = async () => {
    const e = validateEmail(email);
    setEmailError(e || undefined);
    if (e) return;
    setResendLoading(true);
    setResendMsg(null);
    try {
      await api.post('/auth/resend-verification', { email: email.trim() });
      setResendMsg('If an account exists, a verification link has been sent.');
    } catch {
      // avoid enumeration / backend may not support
      setResendMsg('If an account exists, a verification link has been sent.');
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <AuthShell eyebrow="Email verification">
      <h1 className="auth-title">
        {status === 'loading' ? <>Verifying your <span className="accent">email</span>.</> :
         status === 'success' ? <>Email <span className="accent">verified</span>.</> :
         <>Verification <span className="accent">problem</span>.</>}
      </h1>
      <p className="auth-sub">
        {status === 'loading' ? 'Just a moment while we confirm your email address.' :
         status === 'success' ? 'Your account is ready. Sign in to start using AgentForge.' :
         'We couldn’t verify this link. It may have expired or already been used.'}
      </p>

      <div aria-live="polite" className="sr-only" />
      {status === 'loading' && (
        <div className="auth-alert info" role="status">
          <span className="auth-spinner light" aria-hidden="true" style={{ marginTop: 2 }} />
          <div><div className="auth-alert-title">Verifying</div><div>Confirming your verification link...</div></div>
        </div>
      )}

      {status === 'success' && (
        <div className="auth-form">
          <div className="auth-alert info" role="status" style={{ borderColor: 'rgba(61,220,151,.3)', background: 'rgba(61,220,151,.08)', color: '#d8fff0' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="m8 12 2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <div><div className="auth-alert-title">Email verified</div><div>{message}</div></div>
          </div>
          <Link className="auth-btn auth-btn-primary" to="/login" style={{ textDecoration: 'none' }}>
            <span className="auth-btn-inner">Continue to sign in</span>
            <span className="auth-btn-arrow" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
          </Link>
        </div>
      )}

      {status === 'error' && (
        <div className="auth-form">
          <div className="auth-alert" role="alert">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="M12 7v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><circle cx="12" cy="16.5" r=".8" fill="currentColor"/></svg>
            <div><div className="auth-alert-title">Link expired or invalid</div><div>{message}</div></div>
          </div>
          <div style={{ borderTop: '1px solid var(--line)', paddingTop: 16, marginTop: 4 }}>
            <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--text-2)' }}>Need a new verification link? Enter your email.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <TextField label="Email" name="verify-email" type="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); if (emailError) setEmailError(validateEmail(e.target.value) || undefined); }} onBlur={() => setEmailError(validateEmail(email) || undefined)} error={emailError} placeholder="you@company.com" />
              <SubmitButton type="button" loading={resendLoading} onClick={resend}>Resend verification</SubmitButton>
              {resendMsg && <div className="auth-meta success" role="status"><span>{resendMsg}</span></div>}
            </div>
          </div>
          <p className="auth-footer" style={{ marginTop: 4 }}>
            <Link className="auth-link accent" to="/login">Back to sign in</Link>
          </p>
        </div>
      )}
    </AuthShell>
  );
};
