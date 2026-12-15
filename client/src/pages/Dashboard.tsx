import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/auth/ToastProvider';
import { useState } from 'react';

export const Dashboard = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { logout } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const onLogout = async () => {
    setLoggingOut(true);
    await logout();
    toast({ title: 'Logged out', message: 'You have been signed out safely.', tone: 'success' });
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
              <p className="auth-eyebrow">Workspace</p>
              <h1 className="auth-title" style={{ marginBottom: 8 }}>Welcome, <span className="accent">{user?.name?.split(' ')[0] || 'Agent builder'}</span>.</h1>
              <p className="auth-sub" style={{ maxWidth: 560 }}>Your agents, tools, and workflows are ready. This dashboard confirms the authenticated session and route protection are working.</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 14, color: 'var(--text)', fontWeight: 500 }}>{user?.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '.04em' }}>{user?.email}</div>
              </div>
              <button type="button" className="auth-btn auth-btn-secondary" style={{ width: 'auto' }} onClick={onLogout} disabled={loggingOut}>
                {loggingOut ? <><span className="auth-spinner light" aria-hidden="true" />Signing out...</> : 'Log out'}
              </button>
            </div>
          </header>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { label: 'Role', value: user?.role || 'user', note: 'Access level for this session' },
              { label: 'Email status', value: user?.isVerified ? 'Verified' : 'Pending verification', note: user?.isVerified ? 'Your email is confirmed' : 'Verify to unlock full access' },
              { label: 'Session', value: 'Active', note: 'Protected by httpOnly cookie session' },
            ].map((card) => (
              <div key={card.label} className="auth-card" style={{ padding: 22 }}>
                <span className="corner tl" aria-hidden="true" />
                <span className="corner tr" aria-hidden="true" />
                <span className="corner bl" aria-hidden="true" />
                <span className="corner br" aria-hidden="true" />
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: 12 }}>{card.label}</div>
                <div style={{ fontSize: 22, fontFamily: 'Inter Tight, Inter, sans-serif', fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>{card.value}</div>
                <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{card.note}</div>
              </div>
            ))}
          </div>

          <div className="auth-card" style={{ marginTop: 16, padding: 24 }}>
            <span className="corner tl" aria-hidden="true" />
            <span className="corner tr" aria-hidden="true" />
            <span className="corner bl" aria-hidden="true" />
            <span className="corner br" aria-hidden="true" />
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: 10 }}>Next step</div>
                <h2 style={{ margin: 0, fontSize: 22, fontFamily: 'Inter Tight, Inter, sans-serif', color: 'var(--text)' }}>Build your first agent</h2>
                <p style={{ margin: '8px 0 0', color: 'var(--text-2)', fontSize: 14, lineHeight: 1.7, maxWidth: 640 }}>The auth flow is wired end-to-end. From here, connect this workspace to your agent builder, MCP tools, and workflow runs.</p>
              </div>
              {user?.role === 'admin' && (
                <button type="button" className="auth-btn auth-btn-primary" style={{ width: 'auto' }} onClick={() => navigate('/admin')}>
                  <span className="auth-btn-inner">Open admin panel</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
