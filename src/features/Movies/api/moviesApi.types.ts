export type FilmApiTypes = {
  total: number;
  totalPages: number;
  items: FilmCollectionResponseItem[];
};

export type FilmCollectionResponseItem = {
  kinopoiskId: number;
  nameRu: string | null;
  nameEn: string | null;
  nameOriginal: string | null;
  countries: Country[];
  genres: Genre[];
  ratingKinopoisk: number | null;
  ratingImbd: number | null;
  year: string | null;
  type: 'FILM' | 'TV_SHOW' | 'VIDEO' | 'TV_SERIES' | 'MINI_SERIES' | 'CARTOON';
  posterUrl: string;
  posterUrlPreview: string;
};

export type Country = {
  country: string;
};

export type Genre = {
  genre: string;
};

export type MovieThemeParam = 
  | 'TOP_POPULAR_ALL'
  | 'TOP_POPULAR_MOVIES'
  | 'TOP_250_TV_SHOWS'
  | 'TOP_250_MOVIES'
  | 'VAMPIRE_THEME'
  | 'COMICS_THEME'
  | 'CLOSES_RELEASES'
  | 'FAMILY'
  | 'OSKAR_WINNERS_2021'
  | 'LOVE_THEME'
  | 'ZOMBIE_THEME'
  | 'CATASTROPHE_THEME'
  | 'KIDS_ANIMATION_THEME'
  | 'POPULAR_SERIES';

export type GetMovieParams = {
  theme: MovieThemeParam;
  page?: number;
};
