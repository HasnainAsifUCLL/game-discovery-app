export interface Game {
  id: string;
  title: string;
  genres: string[];
  platforms: string[];
  pegi: number;
  description: string;
  playtimeHours: number;
  imageUrl?: string;
}