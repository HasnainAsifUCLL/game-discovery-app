import { create } from 'zustand';
import type { Game } from '../types/game';
import { getDiscoverGames } from '../services/gameService';
import { addLikedGame, getLikedGameIds, removeLikedGame } from '../services/likedGamesService';

export type LikesStatus = 'idle' | 'loading' | 'ready' | 'error';

interface GameState {
  likedGames: Game[];
  likesStatus: LikesStatus;
  loadLikes: () => Promise<void>;
  likeGame: (game: Game) => Promise<void>;
  unlikeGame: (id: Game['id']) => Promise<void>;
  clear: () => void;
}

// Counts the loads and the clears, so the answer of an old request (for example one that finishes after a logout) is not put in the list of the next user.
let latestLoad = 0;

export const useGameStore = create<GameState>((set) => ({
  likedGames: [],
  likesStatus: 'idle',
  /** Loads the likes of the logged in user, newest first. While it runs the status is 'loading'; on a failure it is 'error' (Story_032, Story_034). */
  loadLikes: async () => {
    latestLoad += 1;
    const thisLoad = latestLoad;
    set({ likesStatus: 'loading' });
    try {
      const [ids, catalogue] = await Promise.all([getLikedGameIds(), getDiscoverGames()]);
      if (thisLoad !== latestLoad) {
        return;
      }
      const likedGames = ids
        .map((id) => catalogue.find((game) => game.id === id))
        .filter((game): game is Game => game !== undefined);
      set({ likedGames, likesStatus: 'ready' });
    } catch {
      if (thisLoad === latestLoad) {
        set({ likesStatus: 'error' });
      }
    }
  },
  /** Saves the like first and only then shows the game in My Games. When saving fails the error is passed on and nothing changes (Story_026, Story_031). */
  likeGame: async (game) => {
    const loadAtStart = latestLoad;
    await addLikedGame(game.id);
    if (loadAtStart !== latestLoad) {
      return;
    }
    set((state) =>
      state.likedGames.some((liked) => liked.id === game.id)
        ? state
        : { likedGames: [game, ...state.likedGames] },
    );
  },
  /** Removes the like first and only then removes the game from the list. When it fails the error is passed on and nothing changes (Story_026, Story_030). */
  unlikeGame: async (id) => {
    const loadAtStart = latestLoad;
    await removeLikedGame(id);
    if (loadAtStart !== latestLoad) {
      return;
    }
    set((state) => ({ likedGames: state.likedGames.filter((liked) => liked.id !== id) }));
  },
  /** Forgets the likes in memory, for example at logout, and ignores a load that is still running (Story_033). */
  clear: () => {
    latestLoad += 1;
    set({ likedGames: [], likesStatus: 'idle' });
  },
}));
