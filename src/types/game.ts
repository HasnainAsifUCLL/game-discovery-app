export interface Game {
  id: string;
  title: string;
  genres: string[];
  platforms: string[];
  pegi: number;
  description: string;
  descriptionNl?: string;
  playtimeHours: number;
  imageUrl?: string;
}