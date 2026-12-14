export type Role = "user" | "moderator" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  isVerified: boolean;
  avatar?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<LoginResponse>;
  register: (payload: RegisterPayload) => Promise<string>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
  verifyMFAChallenge: (challengeToken: string, code: string) => Promise<void>;
  hasRole: (...roles: Role[]) => boolean;
}

// ---- MFA / TOTP ----

export interface MFAStatus {
  mfaEnabled: boolean;
  backupCodesRemaining?: number;
}

export interface MFASetupResponse {
  otpauthUrl: string;
  secret: string;
  backupCodes: string[];
}

export interface MFAChallenge {
  mfaRequired: true;
  challengeToken: string;
}

// ---- Sessions ----

export interface SessionInfo {
  id: string;
  deviceName: string;
  ip: string;
  userAgent: string;
  createdAt: string;
  lastUsed: string;
  current: boolean;
}

export interface LoginResponse extends AuthResponse {
  mfaRequired?: boolean;
  challengeToken?: string;
}