
export interface JellyfinItem {
  id: string;
  name: string;
  seriesName?: string;
  seasonNumber?: number;
  episodeNumber?: number;
  type: 'Movie' | 'Series' | 'Episode';
  genres: string[];
  overview: string;
  runtimeTicks?: number;
  imageTag?: string;
  productionYear?: number;
}

export interface Program {
  id: string;
  itemId: string;
  title: string;
  startTime: Date;
  endTime: Date;
  description: string;
  genre: string;
  type: 'Movie' | 'Series' | 'Episode';
}

export interface Channel {
  id: string;
  name: string;
  genre: string;
  programs: Program[];
}

export interface JellyfinConfig {
  url: string;
  apiKey: string;
  userId?: string;
}
