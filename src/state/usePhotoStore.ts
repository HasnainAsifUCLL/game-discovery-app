import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { settingsStorage } from '../services/settingsStorage';

interface PhotoState {
  photos: Record<string, string>;
  setPhoto: (userId: string, uri: string) => void;
  removePhoto: (userId: string) => void;
}

/** Keeps the profile picture of each user on the phone, by user id. It is not stored in the database (Story_058, Story_059). */
export const usePhotoStore = create<PhotoState>()(
  persist(
    (set) => ({
      photos: {},
      /** Saves the picture of this user. */
      setPhoto: (userId, uri) => set((state) => ({ photos: { ...state.photos, [userId]: uri } })),
      /** Removes the picture of this user, so the initials show again. */
      removePhoto: (userId) =>
        set((state) => {
          const { [userId]: removed, ...rest } = state.photos;
          void removed;
          return { photos: rest };
        }),
    }),
    {
      name: 'game-discovery-photos',
      storage: createJSONStorage(() => settingsStorage),
    },
  ),
);
