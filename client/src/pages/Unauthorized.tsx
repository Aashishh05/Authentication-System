import { Link, useNavigate } from 'react-router-dom';

export const Unauthorized = () => {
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
          <p className="auth-eyebrow">401 / Unauthorized</p>
          <h1 className="auth-title" style={{ fontSize: 36 }}>Sign in <span className="accent">required</span>.</h1>
          <p className="auth-sub" style={{ maxWidth: 'none' }}>You need to be signed in to access this page.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link className="auth-btn auth-btn-primary" to="/login" style={{ width: 'auto', textDecoration: 'none' }}>
              <span className="auth-btn-inner">Sign in</span>
            </Link>
            <button type="button" className="auth-btn auth-btn-secondary" style={{ width: 'auto' }} onClick={() => navigate(-1)}>Go back</button>
          </div>
        </div>
      </div>
    </div>
  );
};
