/**
 * Authentication types for the MERN Authentication System
 */

export type Role = 'user' | 'moderator' | 'admin';

export interface UserPublic {
  id: string;
  name: string;
  email: string;
  role: Role;
  isVerified: boolean;
  avatar?: string;
  mfaEnabled?: boolean;
  trustedDevices?: string[];
}

export interface JwtPayload {
  id: string;
  role: Role;
}

export interface TokenPair {
  accessToken: string;
}

export interface ApiResponse<T> {
  message?: string;
  data?: T;
  errors?: Record<string, string[]>;
}

export interface LoginResponse {
  accessToken: string;
  user: UserPublic;
  mfaRequired?: boolean;
  challengeToken?: string;
}

export interface AuthState {
  user: UserPublic | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface PasswordStrength {
  value: number;
  label: 'Weak' | 'Fair' | 'Strong' | 'Very Strong' | 'Excellent';
  color: string;
}