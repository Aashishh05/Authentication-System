import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="auth-root" aria-busy="true" aria-label="Checking session">
        <div className="auth-bg" aria-hidden="true" />
        <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-2)', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase' }}>
            <span className="auth-spinner light" />
            <span>Checking session</span>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname + location.search }} replace />;
  }

  return <>{children}</>;
};
