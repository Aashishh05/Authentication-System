import { api } from "./axios";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  User,
  MFAStatus,
  MFASetupResponse,
  LoginResponse,
  SessionInfo,
} from "../types/auth";

export const loginRequest = (payload: LoginPayload) =>
  api.post<LoginResponse>("/auth/login", payload).then((r) => r.data);

export const registerRequest = (payload: RegisterPayload) =>
  api.post<{ message: string }>("/auth/register", payload).then((r) => r.data);

export const refreshRequest = () =>
  api.post<AuthResponse>("/auth/refresh").then((r) => r.data);

export const logoutRequest = () => api.post("/auth/logout");
export const logoutAllRequest = () => api.post("/auth/logout-all");

export const getMe = () => api.get<{ user: User }>("/auth/me").then((r) => r.data.user);

export const verifyEmailRequest = (token: string) =>
  api.get<{ message: string }>(`/auth/verify-email/${token}`).then((r) => r.data);

export const forgotPasswordRequest = (email: string) =>
  api.post<{ message: string }>("/auth/forgot-password", { email }).then((r) => r.data);

export const resetPasswordRequest = (token: string, password: string) =>
  api.post<{ message: string }>(`/auth/reset-password/${token}`, { password }).then((r) => r.data);

export const changePasswordRequest = (currentPassword: string, newPassword: string) =>
  api.post<{ message: string }>("/auth/change-password", { currentPassword, newPassword }).then((r) => r.data);

export const loginWithGoogle = (code: string) =>
  api.post<AuthResponse>("/auth/google", { code }).then((r) => r.data);

export const resendVerificationRequest = () =>
  api.post<{ message: string }>("/auth/resend-verification").then((r) => r.data);

// ---- MFA / TOTP ----

export const getMFAStatus = () =>
  api.get<MFAStatus>("/auth/mfa/status").then((r) => r.data);

export const setupMFA = () =>
  api.post<MFASetupResponse>("/auth/mfa/setup").then((r) => r.data);

export const verifyMFA = (code: string) =>
  api.post<{ message: string }>("/auth/mfa/verify", { code }).then((r) => r.data);

export const disableMFA = (password: string, code?: string) =>
  api.post<{ message: string }>("/auth/mfa/disable", { password, code }).then((r) => r.data);

export const regenerateBackupCodes = (password: string, code?: string) =>
  api.post<{ backupCodes: string[] }>("/auth/mfa/regenerate-backup", { password, code }).then((r) => r.data);

// ---- MFA login challenge ----

export const verifyMFAChallenge = (challengeToken: string, code: string) =>
  api.post<AuthResponse>("/auth/mfa/challenge", { challengeToken, code }).then((r) => r.data);

// ---- Sessions ----

export const getSessions = () =>
  api.get<{ sessions: SessionInfo[] }>("/auth/sessions").then((r) => r.data.sessions);

export const revokeSession = (sessionId: string) =>
  api.delete<{ message: string }>(`/auth/sessions/${sessionId}`).then((r) => r.data);

export const revokeAllOtherSessions = () =>
  api.delete<{ message: string }>("/auth/sessions").then((r) => r.data);