import { supabase } from './supabaseClient';
import { withTimeout } from './withTimeout';

const DUPLICATE_ERROR_CODE = '23505';

/** Returns the Supabase client, or stops with a 'not connected' error when the app has no Supabase settings (Story_031). */
function getClient() {
  if (supabase === undefined) {
    throw new Error('error.notConnected');
  }
  return supabase;
}

/** Returns the ids of the games the logged in user liked, the newest like first. The database only returns the rows of this user (Story_029, Story_031, Story_033). */
export async function getLikedGameIds(): Promise<string[]> {
  const { data, error } = await withTimeout(
    getClient().from('liked_games').select('game_id').order('created_at', { ascending: false }),
  );
  if (error !== null) {
    throw new Error(error.message);
  }
  return (data ?? []).map((row) => String(row.game_id));
}

/** Saves a like for the logged in user. A like that already exists is not an error (Story_026, Story_031). */
export async function addLikedGame(gameId: string): Promise<void> {
  const { error } = await withTimeout(getClient().from('liked_games').insert({ game_id: gameId }));
  if (error !== null && error.code !== DUPLICATE_ERROR_CODE) {
    throw new Error(error.message);
  }
}

/** Removes a like of the logged in user (Story_026, Story_030, Story_031). */
export async function removeLikedGame(gameId: string): Promise<void> {
  const { error } = await withTimeout(getClient().from('liked_games').delete().eq('game_id', gameId));
  if (error !== null) {
    throw new Error(error.message);
  }
}
