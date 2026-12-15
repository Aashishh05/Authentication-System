import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  success?: boolean;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
};

export const SubmitButton = ({
  loading,
  success,
  children,
  variant = 'primary',
  fullWidth = true,
  className,
  disabled,
  ...props
}: Props) => {
  const isDisabled = disabled || loading || success;
  return (
    <button
      type="submit"
      className={[
        'auth-btn',
        variant === 'primary' ? 'auth-btn-primary' : 'auth-btn-secondary',
        className,
      ].filter(Boolean).join(' ')}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      data-loading={loading || undefined}
      style={fullWidth ? undefined : { width: 'auto' }}
      {...props}
    >
      <span className="auth-btn-inner">
        {loading ? (
          <>
            <span className={`auth-spinner ${variant === 'secondary' ? 'light' : ''}`} aria-hidden="true" />
            <span>Working...</span>
          </>
        ) : success ? (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="m8 12 2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span>Done</span>
          </>
        ) : (
          <span>{children}</span>
        )}
      </span>
      {variant === 'primary' && !loading && !success && (
        <span className="auth-btn-arrow" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </span>
      )}
    </button>
  );
};
