import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import type { Role } from '@/types/auth';

export const RoleRoute = ({
  children,
  allowedRoles: allowed = ['user', 'moderator', 'admin'],
}: { children: React.ReactNode; allowedRoles?: Role[] }) => {
  const { user } = useSelector((state: RootState) => state.auth);

  // If no user, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If user role is allowed, render children
  if (allowed.includes(user.role as Role)) {
    return <>{children}</>;
  }

  // Otherwise redirect to unauthorized
  return <Navigate to="/unauthorized" replace />;
};