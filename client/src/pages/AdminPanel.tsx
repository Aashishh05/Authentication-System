import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/auth/ToastProvider';
import { useState } from 'react';

export const AdminPanel = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { logout } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const onLogout = async () => {
    setLoggingOut(true);
    await logout();
    toast({ title: 'Logged out', message: 'Admin session ended.', tone: 'success' });
    navigate('/login', { replace: true });
  };

  return (
    <div className="auth-root">
      <div className="auth-bg" aria-hidden="true" />
      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', padding: '32px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, marginBottom: 32, flexWrap: 'wrap' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                <span className="auth-logo" aria-hidden="true"><span className="auth-logo-inner" /></span>
                <span className="auth-wordmark">AgentForge</span>
              </div>
              <p className="auth-eyebrow">Admin</p>
              <h1 className="auth-title" style={{ marginBottom: 8 }}>Admin <span className="accent">control</span>.</h1>
              <p className="auth-sub" style={{ maxWidth: 560 }}>Manage access and platform operations. This area is protected by role-based routing.</p>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <button type="button" className="auth-btn auth-btn-secondary" style={{ width: 'auto' }} onClick={() => navigate('/dashboard')}>Dashboard</button>
              <button type="button" className="auth-btn auth-btn-secondary" style={{ width: 'auto' }} onClick={onLogout} disabled={loggingOut}>
                {loggingOut ? <><span className="auth-spinner light" aria-hidden="true" />Signing out...</> : 'Log out'}
              </button>
            </div>
          </header>

          <div className="auth-card" style={{ padding: 24, marginBottom: 16 }}>
            <span className="corner tl" aria-hidden="true" />
            <span className="corner tr" aria-hidden="true" />
            <span className="corner bl" aria-hidden="true" />
            <span className="corner br" aria-hidden="true" />
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: 10 }}>Signed in as</div>
            <div style={{ color: 'var(--text)', fontSize: 18, fontWeight: 600 }}>{user?.name}</div>
            <div style={{ color: 'var(--text-2)', fontSize: 14, marginTop: 4 }}>{user?.email} · <span style={{ color: 'var(--accent-glow)' }}>{user?.role}</span></div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {[
              { title: 'User management', desc: 'Review accounts, roles, and access.' },
              { title: 'System settings', desc: 'Configure platform and auth policies.' },
              { title: 'Audit log', desc: 'Inspect security and activity events.' },
            ].map((item) => (
              <div key={item.title} className="auth-card" style={{ padding: 22 }}>
                <span className="corner tl" aria-hidden="true" />
                <span className="corner tr" aria-hidden="true" />
                <span className="corner bl" aria-hidden="true" />
                <span className="corner br" aria-hidden="true" />
                <h3 style={{ margin: '0 0 8px', fontSize: 18, fontFamily: 'Inter Tight, Inter, sans-serif', color: 'var(--text)' }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
