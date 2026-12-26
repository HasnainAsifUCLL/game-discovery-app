import type { StateStorage } from 'zustand/middleware';

/** Keeps the settings on the device, so they survive a restart (Story_012, Story_013, Story_016). */
export const settingsStorage: StateStorage = {
  getItem: (name) => (typeof localStorage === 'undefined' ? null : localStorage.getItem(name)),
  setItem: (name, value) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(name, value);
    }
  },
  removeItem: (name) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(name);
    }
  },
};
