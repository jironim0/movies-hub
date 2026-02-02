export type GetMoviesQueryParams = {
    genres?: number[],
    order?: 'RATING' | 'NUM_VOTE' | 'YEAR',
    type?: 'ALL' | 'FILM' | 'TV_SHOW' | 'TV_SERIES' | 'MINI_SERIES',
    ratingFrom?: number,
    ratingTo?: number,
    yearFrom?: number,
    yearTo?: number,
    imdbId?: string,
    keyword?: string,
    page?: number
}

export type FilmSearchByFiltersResponse = {
  total: number;
  totalPages: number;
  items: MovieShortItem[]
};

export type MovieShortItem = {
  kinopoiskId: number;
  imdbId: string | null;
  nameRu: string | null;
  nameEn: string | null;
  nameOriginal: string | null;
  countries: Array<{country: string;}>;
  genres: Array<{genre: string;}>;
  ratingKinopoisk: number | null;
  ratingImdb: number | null;
  year: number | null;
  type: 'FILM' | 'TV_SHOW' | 'VIDEO' | 'MINI_SERIES' | 'TV_SERIES' | 'UNKNOWN';
  posterUrl: string;
  posterUrlPreview: string;
};