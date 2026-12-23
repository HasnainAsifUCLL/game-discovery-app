import { create } from 'zustand';
import {
  login as loginService,
  logout as logoutService,
  register as registerService,
  updateName as updateNameService,
  restoreSession,
} from '../services/authService';
import type { User } from '../types/User';
import { useGameStore } from './useGameStore';

interface AuthState {
  user: User | undefined;
  isAuthenticated: boolean;
  isLoading: boolean;
  isRestoring: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  updateName: (name: string) => Promise<void>;
  logout: () => Promise<void>;
  restore: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: undefined,
  isAuthenticated: false,
  isLoading: false,
  isRestoring: true,
  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const user = await loginService(email, password);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  register: async (name, email, password) => {
    set({ isLoading: true });
    try {
      const user = await registerService(name, email, password);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  updateName: async (name) => {
    const user = await updateNameService(name);
    set({ user });
  },
  logout: async () => {
    await logoutService();
    useGameStore.setState({ likedGames: [] });
    set({ user: undefined, isAuthenticated: false });
  },
  restore: async () => {
    const user = await restoreSession();
    if (user === undefined) {
      set({ isRestoring: false });
      return;
    }
    set({ user, isAuthenticated: true, isRestoring: false });
  },
}));
