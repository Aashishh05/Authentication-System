import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';

export const GuestRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, user, isLoading } = useSelector((state: RootState) => state.auth);

  if (isLoading) {
    return (
      <div className="auth-root" aria-busy="true" aria-label="Loading">
        <div className="auth-bg" aria-hidden="true" />
        <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-2)', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase' }}>
            <span className="auth-spinner light" />
            <span>Loading session</span>
          </div>
        </div>
      </div>
    );
  }

  if (isAuthenticated && user) {
    const target = user.role === 'admin' ? '/admin' : '/dashboard';
    return <Navigate to={target} replace />;
  }

  return <>{children}</>;
};
