/**
 * TMDB API の応答の型。axios-case-converter で camelCase に変換した後の形で、
 * 使う項目だけを定義する。
 * 公式の仕様: https://developer.themoviedb.org/openapi/tmdb-api.json
 */

export type TmdbV3MoviesResponse = {
  results: Array<TmdbV3Movie>;
};

export type TmdbV3MovieResponse = TmdbV3Movie;

export type TmdbV3Movie = {
  adult?: boolean;
  backdropPath?: string;
  genres: Array<TmdbV3Genre>;
  id?: number;
  posterPath?: string | null;
  title: string;
  overview?: string;
  voteAverage?: number;
  voteCount?: number;
};

export type TmdbV3MyFavoriteMovie = {
  adult?: boolean;
  backdropPath?: string;
  genreIds?: Array<TmdbV3Genre["id"]>;
  id?: number;
  posterPath?: string | null;
  voteAverage?: number;
  voteCount?: number;
  overview?: string;
  title: string;
};

export type TmdbV3GetMyFavoriteMoviesResponse = {
  page: number;
  results: Array<TmdbV3MyFavoriteMovie>;
  totalPages: number;
  totalResults: number;
};

export type TmdbV3Genre = {
  id?: number;
  name?: string;
};

export type TmdbV3GetGenresResponse = { genres: Array<TmdbV3Genre> };
