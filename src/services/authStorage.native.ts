import * as SecureStore from 'expo-secure-store';
import type { SupportedStorage } from '@supabase/supabase-js';

const CHUNK_SIZE = 1800;

/** Removes all stored chunks of one value from the secure storage (Story_003, Story_004). */
async function removeChunks(key: string): Promise<void> {
  const countText = await SecureStore.getItemAsync(`${key}.count`);
  const count = countText === null ? 0 : Number(countText);
  for (let index = 0; index < count; index++) {
    await SecureStore.deleteItemAsync(`${key}.${index}`);
  }
  await SecureStore.deleteItemAsync(`${key}.count`);
}

/** Stores the session in the secure storage of the phone, in chunks because one value has a size limit (Story_003). */
export const authStorage: SupportedStorage = {
  getItem: async (key) => {
    const countText = await SecureStore.getItemAsync(`${key}.count`);
    if (countText === null) {
      return null;
    }
    let value = '';
    for (let index = 0; index < Number(countText); index++) {
      const chunk = await SecureStore.getItemAsync(`${key}.${index}`);
      if (chunk === null) {
        return null;
      }
      value += chunk;
    }
    return value;
  },
  setItem: async (key, value) => {
    await removeChunks(key);
    const count = Math.ceil(value.length / CHUNK_SIZE);
    for (let index = 0; index < count; index++) {
      await SecureStore.setItemAsync(`${key}.${index}`, value.slice(index * CHUNK_SIZE, (index + 1) * CHUNK_SIZE));
    }
    await SecureStore.setItemAsync(`${key}.count`, String(count));
  },
  removeItem: removeChunks,
};
