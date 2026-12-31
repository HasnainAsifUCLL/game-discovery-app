
import { Game } from '../types/game';
import { supabase } from './supabaseClient';
import { withTimeout } from './withTimeout';

export async function getDiscoverGames(): Promise<Game[]> {

    if (supabase === undefined) {
      return [];
    }
  const { data, error } = await withTimeout(
    supabase
      .from('games')
      .select(GAME_COLUMNS)
      .order('id', { ascending: true }),
  );

  if (error) {
    console.error('Supabase error:', error.message);
    throw error;
  }

  return (data ?? []).map(toGame);
}

/** Loads one game by its id. Gives back undefined when that game does not exist (Story_031). */
export async function getGameById(id: string): Promise<Game | undefined> {
  if (supabase === undefined) {
    throw new Error('error.notConnected');
  }
  const { data, error } = await withTimeout(
    supabase.from('games').select(GAME_COLUMNS).eq('id', id).maybeSingle(),
  );

  if (error) {
    console.error('Supabase error:', error.message);
    throw error;
  }

  return data ? toGame(data) : undefined;
}

const GAME_COLUMNS = 'id, title, pegi, description, description_nl, playtime_hours, genres, platforms, image_url';

interface GameRow {
  id: number | string;
  title: string;
  genres?: string[];
  platforms?: string[];
  pegi: number;
  description: string;
  description_nl?: string | null;
  playtime_hours: number;
  image_url?: string;
}

function toGame(row: GameRow): Game {
  return {
    id: String(row.id),
    title: row.title,
    genres: row.genres ?? [],
    platforms: row.platforms ?? [],
    pegi: row.pegi,
    description: row.description,
    descriptionNl: row.description_nl ?? undefined,
    playtimeHours: row.playtime_hours,
    imageUrl: row.image_url ?? undefined,
  };
}

export async function getMyGames(): Promise<Game[]> {
  return await getDiscoverGames();
}
