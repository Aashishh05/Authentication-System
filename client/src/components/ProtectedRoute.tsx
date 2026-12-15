import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  // Allow access to login and register pages even when not authenticated
  const isPublicPage = location.pathname === '/login' || location.pathname === '/register';

  if (isAuthenticated || isPublicPage) {
    return <>{children}</>;
  }

  return <Navigate to="/login" state={{ from: location.pathname }} replace />;
};