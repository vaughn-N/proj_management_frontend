import { create } from 'zustand';
import type { User } from '../types';
import { authService } from '../services/authService';

interface AuthStore {
  // State
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  getCurrentUser: () => Promise<void>;
  refreshToken: (refreshToken: string) => Promise<void>;
  clearError: () => void;
  initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  loading: false,
  error: null,

  login: async (email: string, password: string) => {
    set({ loading: true, error: null });
    try {
      const response = await authService.login({ email, password });

      // Token and user are nested inside response.data
      const { token, user, refresh_token } = response.data;

      if (!token) {
        throw new Error('No token received from server');
      }

      console.log('💾 Saving token to localStorage...');
      localStorage.setItem('token', token);
      localStorage.setItem('refreshToken', refresh_token);

      // Verify token was saved
      const savedToken = localStorage.getItem('token');
      console.log('✅ Token saved:', !!savedToken);

      set({
        user,
        token,
        isAuthenticated: true,
        loading: false,
      });
    } catch (error: any) {
      console.error('❌ Login failed:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Login failed';
      set({ error: errorMessage, loading: false });
      throw error;
    }
  },

  register: async (name: string, email: string, password: string) => {
    set({ loading: true, error: null });
    try {
      const response = await authService.register({ name, email, password });
      const { user, token } = response.data;

      localStorage.setItem('token', token);
      set({
        user,
        token,
        isAuthenticated: true,
        loading: false,
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Registration failed';
      set({ error: errorMessage, loading: false });
      throw error;
    }
  },

  logout: async () => {
    set({ loading: true });
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
      });
    }
  },

  setUser: (user: User) => {
    set({ user });
  },

  setToken: (token: string) => {
    localStorage.setItem('token', token);
    set({ token });
  },

  getCurrentUser: async () => {
    set({ loading: true });
    try {
      const response = await authService.getCurrentUser();
      set({ user: response.data, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  refreshToken: async (refreshToken: string) => {
    try {
      const response = await authService.refreshToken(refreshToken);
      const newToken = response.data.token;
      localStorage.setItem('token', newToken);
      set({ token: newToken });
    } catch (error) {
      localStorage.removeItem('token');
      set({ token: null, isAuthenticated: false });
      throw error;
    }
  },

  clearError: () => {
    set({ error: null });
  },

  initializeAuth: async () => {
    const token = localStorage.getItem('token');
    if (token) {
      set({ token, loading: true });
      try {
        await get().getCurrentUser();
        set({ isAuthenticated: true, loading: false });
      } catch (error) {
        console.error('Failed to initialize auth:', error);
        localStorage.removeItem('token');
        set({ token: null, isAuthenticated: false, loading: false });
      }
    }
  },
}));
