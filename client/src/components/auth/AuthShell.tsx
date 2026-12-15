import type { ReactNode } from 'react';
import { BrandPanel } from './BrandPanel';
import '@/styles/auth.css';

export const AuthShell = ({
  children,
  eyebrow = 'Secure access',
}: {
  children: ReactNode;
  eyebrow?: string;
}) => {
  return (
    <div className="auth-root">
      <div className="auth-bg" aria-hidden="true" />
      <div className="auth-shell">
        <div className="auth-form-side">
          <div className="auth-card-wrap">
            <a className="auth-brand-mark" href="/" aria-label="AgentForge home">
              <span className="auth-logo" aria-hidden="true">
                <span className="auth-logo-inner" />
              </span>
              <span className="auth-wordmark">AgentForge</span>
            </a>
            <div className="auth-card">
              <span className="corner tl" aria-hidden="true" />
              <span className="corner tr" aria-hidden="true" />
              <span className="corner bl" aria-hidden="true" />
              <span className="corner br" aria-hidden="true" />
              <p className="auth-eyebrow">{eyebrow}</p>
              {children}
            </div>
            <p className="auth-note">
              Protected by encrypted sessions. <span style={{ color: 'var(--text-2)' }}>Need help?</span>{' '}
              <span className="auth-link" style={{ cursor: 'default', borderBottomColor: 'transparent' }}>support@agentforge.dev</span>
            </p>
          </div>
        </div>
        <BrandPanel />
      </div>
    </div>
  );
};
