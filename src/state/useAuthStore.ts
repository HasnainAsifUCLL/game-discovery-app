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
import { useSessionMarkerStore } from './useSessionMarkerStore';

interface AuthState {
  user: User | undefined;
  isAuthenticated: boolean;
  isLoading: boolean;
  isRestoring: boolean;
  sessionExpired: boolean;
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
  sessionExpired: false,
  /** Logs in, starts loading the likes of the user and marks the user as authenticated (Story_002, Story_025). */
  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const user = await loginService(email, password);
      useSessionMarkerStore.getState().setWasLoggedIn(true);
      void useGameStore.getState().loadLikes();
      set({ user, isAuthenticated: true, isLoading: false, sessionExpired: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  /** Registers an account, starts loading the likes and logs the new user in (Story_001, Story_025). */
  register: async (name, email, password) => {
    set({ isLoading: true });
    try {
      const user = await registerService(name, email, password);
      useSessionMarkerStore.getState().setWasLoggedIn(true);
      void useGameStore.getState().loadLikes();
      set({ user, isAuthenticated: true, isLoading: false, sessionExpired: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  /** Saves the name and updates the user shown in the app (Story_010). */
  updateName: async (name) => {
    const user = await updateNameService(name);
    set({ user });
  },
  /** Logs out and clears the liked games kept in memory. When logging out fails nothing changes (Story_004, Story_007, Story_026). */
  logout: async () => {
    await logoutService();
    useSessionMarkerStore.getState().setWasLoggedIn(false);
    useGameStore.getState().clear();
    set({ user: undefined, isAuthenticated: false });
  },
  /** Restores the stored session when the app starts, so the user stays logged in. When no session is left but the user was logged in, sessionExpired is set so the login screen can say so (Story_003). The likes of a restored user are loaded again (Story_025). */
  restore: async () => {
    const user = await restoreSession();
    if (user === undefined) {
      const sessionExpired = useSessionMarkerStore.getState().wasLoggedIn;
      useSessionMarkerStore.getState().setWasLoggedIn(false);
      set({ isRestoring: false, sessionExpired });
      return;
    }
    useSessionMarkerStore.getState().setWasLoggedIn(true);
    void useGameStore.getState().loadLikes();
    set({ user, isAuthenticated: true, isRestoring: false });
  },
}));
