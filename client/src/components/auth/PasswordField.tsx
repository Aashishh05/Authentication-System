import { forwardRef, useState, type InputHTMLAttributes } from 'react';
import { StrengthMeter } from './StrengthMeter';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> & {
  label: string;
  error?: string;
  hint?: string;
  showStrength?: boolean;
  showCapsWarning?: boolean;
};

export const PasswordField = forwardRef<HTMLInputElement, Props>(function PasswordField(
  { label, error, hint, showStrength = false, showCapsWarning = true, id, className, value, onKeyUp, onKeyDown, ...props },
  ref,
) {
  const [visible, setVisible] = useState(false);
  const [caps, setCaps] = useState(false);
  const inputId = id || props.name || 'password';
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
  const val = typeof value === 'string' ? value : '';

  return (
    <div className="auth-field">
      <div className="auth-label-row">
        <label className="auth-label" htmlFor={inputId}>{label}</label>
      </div>
      <div className="auth-input-wrap">
        <input
          ref={ref}
          id={inputId}
          type={visible ? 'text' : 'password'}
          className={['auth-input', 'has-toggle', className].filter(Boolean).join(' ')}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          value={value}
          onKeyUp={(e) => {
            if (showCapsWarning) setCaps(e.getModifierState?.('CapsLock') ?? false);
            onKeyUp?.(e);
          }}
          onKeyDown={(e) => {
            if (showCapsWarning) setCaps(e.getModifierState?.('CapsLock') ?? false);
            onKeyDown?.(e);
          }}
          {...props}
        />
        <button
          type="button"
          className="auth-toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          tabIndex={0}
        >
          {visible ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 3l18 18M10.6 10.7a2 2 0 102.8 2.8M9.5 5.1A11.4 11.4 0 0112 4.8c5 0 8.7 3.4 10 7.2a11 11 0 01-4.1 5.3M6.2 6.3A11 11 0 002 12c1.3 3.8 5 7.2 10 7.2 1.8 0 3.5-.4 5-.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12c1.3-3.8 5-7.2 10-7.2s8.7 3.4 10 7.2c-1.3 3.8-5 7.2-10 7.2S3.3 15.8 2 12Z" stroke="currentColor" strokeWidth="1.6"/><circle cx="12" cy="12" r="2.7" stroke="currentColor" strokeWidth="1.6"/></svg>
          )}
        </button>
      </div>
      {showStrength && <StrengthMeter password={val} />}
      {caps && !error && (
        <div className="auth-meta" role="status" aria-live="polite" style={{ color: 'var(--warn)' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 20.5 19H3.5L12 3Z" stroke="currentColor" strokeWidth="1.6"/><path d="M12 9v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><circle cx="12" cy="15.8" r=".8" fill="currentColor"/></svg>
          <span>Caps Lock is on.</span>
        </div>
      )}
      {error ? (
        <div className="auth-meta error" id={`${inputId}-error`} role="status" aria-live="polite">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          <span>{error}</span>
        </div>
      ) : !caps && hint ? (
        <div className="auth-meta" id={`${inputId}-hint`}>{hint}</div>
      ) : !caps && !showStrength ? (
        <div className="auth-meta-placeholder" aria-hidden="true" />
      ) : null}
    </div>
  );
});
