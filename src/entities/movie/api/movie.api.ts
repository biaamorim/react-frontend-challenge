import { tmdb } from '@/shared/api/tmdb'
import type { PaginatedResponse } from '@/shared/types'
import type { Movie, MovieDetail, Credits, VideosResponse, GenresResponse } from '../model/types'

export interface MovieFilters {
  query?: string
  genreId?: number
  year?: number
  minRating?: number
  page?: number
}

export async function fetchTrending(page = 1): Promise<PaginatedResponse<Movie>> {
  const { data } = await tmdb.get<PaginatedResponse<Movie>>('/trending/movie/week', {
    params: { page },
  })
  return data
}

export async function fetchPopular(page = 1): Promise<PaginatedResponse<Movie>> {
  const { data } = await tmdb.get<PaginatedResponse<Movie>>('/movie/popular', {
    params: { page },
  })
  return data
}

export async function searchMovies(filters: MovieFilters): Promise<PaginatedResponse<Movie>> {
  const { query, genreId, year, minRating, page = 1 } = filters

  if (query) {
    const { data } = await tmdb.get<PaginatedResponse<Movie>>('/search/movie', {
      params: { query, page, year },
    })
    return data
  }

  const { data } = await tmdb.get<PaginatedResponse<Movie>>('/discover/movie', {
    params: {
      page,
      with_genres: genreId || undefined,
      primary_release_year: year || undefined,
      'vote_average.gte': minRating || undefined,
      sort_by: 'popularity.desc',
    },
  })
  return data
}

export async function fetchMovieDetail(id: number): Promise<MovieDetail> {
  const { data } = await tmdb.get<MovieDetail>(`/movie/${id}`)
  return data
}

export async function fetchMovieCredits(id: number): Promise<Credits> {
  const { data } = await tmdb.get<Credits>(`/movie/${id}/credits`)
  return data
}

export async function fetchMovieVideos(id: number): Promise<VideosResponse> {
  const { data } = await tmdb.get<VideosResponse>(`/movie/${id}/videos`)
  return data
}

export async function fetchGenres(): Promise<GenresResponse> {
  const { data } = await tmdb.get<GenresResponse>('/genre/movie/list')
  return data
}
