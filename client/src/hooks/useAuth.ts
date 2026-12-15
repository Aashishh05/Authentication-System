import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '@/store';
import api from '@/api/axios';
import { setLoading, setAuthenticated, logout as logoutAction } from '@/store/authSlice';
import type { LoginResponse } from '@/types/auth';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, isAuthenticated, isLoading, error } = useSelector((state: RootState) => state.auth);

  const login = async (credentials: LoginCredentials, onMfaChallenge?: (challengeToken: string) => void) => {
    dispatch(setLoading(true));
    try {
      const response = await api.post<LoginResponse>('/auth/login', credentials);

      if (response.data.mfaRequired && response.data.challengeToken) {
        onMfaChallenge?.(response.data.challengeToken);
        dispatch(setLoading(false));
        return { mfaRequired: true, challengeToken: response.data.challengeToken };
      }

      if (response.data.accessToken) {
        sessionStorage.setItem('access_token', response.data.accessToken);
      }
      dispatch(setAuthenticated({ user: response.data.user }));
      return { mfaRequired: false, challengeToken: null, user: response.data.user };
    } catch (err: any) {
      dispatch(setLoading(false));
      return { error: err.response?.data?.message || 'Login failed' };
    }
  };

  const register = async (credentials: RegisterCredentials) => {
    dispatch(setLoading(true));
    try {
      await api.post('/auth/register', credentials);
      dispatch(setLoading(false));
      return { success: true };
    } catch (err: any) {
      dispatch(setLoading(false));
      return { error: err.response?.data?.message || 'Registration failed' };
    }
  };

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // ignore network/logout errors; still clear local state
    } finally {
      sessionStorage.removeItem('access_token');
      dispatch(logoutAction());
    }
  }, [dispatch]);

  const restoreSession = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      const response = await api.get('/auth/me');
      const payload = response.data;
      const userData = payload?.user ?? payload;
      if (userData && userData.id) {
        dispatch(setAuthenticated({ user: userData }));
      } else {
        sessionStorage.removeItem('access_token');
        dispatch(logoutAction());
      }
    } catch {
      sessionStorage.removeItem('access_token');
      dispatch(logoutAction());
    }
  }, [dispatch]);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    restoreSession,
  };
};