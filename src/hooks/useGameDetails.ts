import { useEffect, useState } from 'react';
import { getGameById } from '../services/gameService';
import type { Game } from '../types/game';

export type GameDetailsState =
  | { status: 'loading' }
  | { status: 'ready'; game: Game }
  | { status: 'notFound' }
  | { status: 'error' };

/** Loads one game by id and tells the screen if it is loading, ready, not found or failed (Story_031). */
export function useGameDetails(id: string | undefined): { state: GameDetailsState; reload: () => void } {
  const [state, setState] = useState<GameDetailsState>({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState<number>(0);

  useEffect(() => {
    let isCurrent = true;
    async function load() {
      if (id === undefined || id === '') {
        setState({ status: 'notFound' });
        return;
      }
      setState({ status: 'loading' });
      try {
        const game = await getGameById(id);
        if (!isCurrent) {
          return;
        }
        setState(game === undefined ? { status: 'notFound' } : { status: 'ready', game });
      } catch {
        if (isCurrent) {
          setState({ status: 'error' });
        }
      }
    }
    void load();
    return () => {
      isCurrent = false;
    };
  }, [id, reloadKey]);

  return { state, reload: () => setReloadKey(reloadKey + 1) };
}
