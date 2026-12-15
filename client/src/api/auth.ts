import api from './axios';

// Auth endpoint functions

export const register = async (name: string, email: string, password: string) => {
  const response = await api.post('/auth/register', { name, email, password });
  return response.data;
};

export const login = async (email: string, password: string) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const refresh = async () => {
  const response = await api.post('/auth/refresh');
  return response.data;
};

export const logout = async () => {
  await api.post('/auth/logout');
};

export const logoutAll = async () => {
  await api.post('/auth/logout-all');
};

export const me = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

export const changePassword = async (oldPassword: string, newPassword: string) => {
  await api.post('/auth/change-password', { oldPassword, newPassword });
};

export const forgotPassword = async (email: string) => {
  await api.post('/auth/forgot-password', { email });
};

export const resetPassword = async (token: string, newPassword: string) => {
  await api.post(`/auth/reset-password/${token}`, { newPassword });
};

export const verifyEmail = async (token: string) => {
  await api.get(`/auth/verify-email/${token}`);
};

export const resendVerification = async () => {
  await api.post('/auth/resend-verification');
};

export const googleAuth = async () => {
  const response = await api.get('/auth/google');
  return response.data;
};