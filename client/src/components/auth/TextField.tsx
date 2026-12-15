import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label: string;
  error?: string;
  hint?: string;
  success?: string;
  labelExtra?: ReactNode;
};

export const TextField = forwardRef<HTMLInputElement, Props>(function TextField(
  { label, error, hint, success, labelExtra, id, className, ...props },
  ref,
) {
  const inputId = id || props.name || label.toLowerCase().replace(/\s+/g, '-');
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : success ? `${inputId}-success` : undefined;
  return (
    <div className="auth-field">
      <div className="auth-label-row">
        <label className="auth-label" htmlFor={inputId}>{label}</label>
        {labelExtra}
      </div>
      <div className="auth-input-wrap">
        <input
          ref={ref}
          id={inputId}
          className={['auth-input', className].filter(Boolean).join(' ')}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          {...props}
        />
      </div>
      {error ? (
        <div className="auth-meta error" id={`${inputId}-error`} role="status" aria-live="polite">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><circle cx="12" cy="16.5" r=".8" fill="currentColor"/></svg>
          <span>{error}</span>
        </div>
      ) : success ? (
        <div className="auth-meta success" id={`${inputId}-success`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="m8 12 2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span>{success}</span>
        </div>
      ) : hint ? (
        <div className="auth-meta" id={`${inputId}-hint`}>{hint}</div>
      ) : (
        <div className="auth-meta-placeholder" aria-hidden="true" />
      )}
    </div>
  );
});
