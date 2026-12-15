import { useNavigate } from 'react-router-dom';

export const Forbidden = () => {
  const navigate = useNavigate();
  return (
    <div className="auth-root">
      <div className="auth-bg" aria-hidden="true" />
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, position: 'relative', zIndex: 1 }}>
        <div className="auth-card" style={{ maxWidth: 480, width: '100%' }}>
          <span className="corner tl" aria-hidden="true" />
          <span className="corner tr" aria-hidden="true" />
          <span className="corner bl" aria-hidden="true" />
          <span className="corner br" aria-hidden="true" />
          <p className="auth-eyebrow">403 / Access denied</p>
          <h1 className="auth-title" style={{ fontSize: 36 }}>You don&apos;t have <span className="accent">access</span>.</h1>
          <p className="auth-sub" style={{ maxWidth: 'none' }}>This page is restricted. If you think this is a mistake, contact your administrator.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" className="auth-btn auth-btn-primary" style={{ width: 'auto' }} onClick={() => navigate(-1)}>
              <span className="auth-btn-inner">Go back</span>
            </button>
            <button type="button" className="auth-btn auth-btn-secondary" style={{ width: 'auto' }} onClick={() => navigate('/dashboard')}>
              Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
