import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { settingsStorage } from '../services/settingsStorage';

interface SessionMarkerState {
  wasLoggedIn: boolean;
  setWasLoggedIn: (wasLoggedIn: boolean) => void;
}

/**
 * Remembers on the device whether the user was logged in when the app was closed.
 * When the app starts without a session but this marker is set, the session expired and the user is told (Story_003).
 */
export const useSessionMarkerStore = create<SessionMarkerState>()(
  persist(
    (set) => ({
      wasLoggedIn: false,
      setWasLoggedIn: (wasLoggedIn) => set({ wasLoggedIn }),
    }),
    {
      name: 'game-discovery-session-marker',
      storage: createJSONStorage(() => settingsStorage),
      partialize: (state) => ({ wasLoggedIn: state.wasLoggedIn }),
    },
  ),
);
