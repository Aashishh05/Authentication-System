import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, UserPublic } from '@/types/auth';

export interface SetUserActionPayload {
  user: UserPublic;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setAuthenticated: (state, action: PayloadAction<SetUserActionPayload>) => {
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.error = null;
      state.isLoading = false;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.isLoading = false;
      sessionStorage.removeItem('access_token');
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const { setLoading, setAuthenticated, logout, setError } = authSlice.actions;
export default authSlice.reducer;