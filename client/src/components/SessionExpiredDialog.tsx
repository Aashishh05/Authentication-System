import { useDispatch } from 'react-redux';
import { logout } from '@/store/authSlice';
import { useLocation } from 'react-router-dom';
import { useEffect, useCallback } from 'react';

export const SessionExpiredDialog = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const navigateToReLogin = useCallback(() => {
    const searchParams = new URLSearchParams(location.search);
    const from = searchParams.get('from') || '/login';

    // Clear auth storage
    localStorage.removeItem('access_token');

    // Navigate to login with from param
    const loginPath = from.includes('?') ? `${from}&reauth=1` : `${from}?reauth=1`;
    window.location.href = loginPath;
  }, [location]);

  useEffect(() => {
    const handleStorageEvent = (event: StorageEvent) => {
      if (event.key === 'access_token' || event.key === 'refresh-token') {
        dispatch(logout());
        navigateToReLogin();
      }
    };

    window.addEventListener('storage', handleStorageEvent);
    return () => window.removeEventListener('storage', handleStorageEvent);
  }, [dispatch, navigateToReLogin]);

  return null; // UI handled elsewhere (via interceptor)
};