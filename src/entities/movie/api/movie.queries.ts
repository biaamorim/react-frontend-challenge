import { useQuery, keepPreviousData } from '@tanstack/react-query'
import {
  fetchTrending,
  fetchPopular,
  searchMovies,
  fetchMovieDetail,
  fetchMovieCredits,
  fetchMovieVideos,
  fetchGenres,
  type MovieFilters,
} from './movie.api'

export const movieKeys = {
  all: ['movies'] as const,
  trending: (page: number) => ['movies', 'trending', page] as const,
  popular: (page: number) => ['movies', 'popular', page] as const,
  search: (filters: MovieFilters) => ['movies', 'search', filters] as const,
  detail: (id: number) => ['movies', 'detail', id] as const,
  credits: (id: number) => ['movies', 'credits', id] as const,
  videos: (id: number) => ['movies', 'videos', id] as const,
  genres: () => ['movies', 'genres'] as const,
}

export function useTrending(page = 1) {
  return useQuery({
    queryKey: movieKeys.trending(page),
    queryFn: () => fetchTrending(page),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
  })
}

export function usePopular(page = 1) {
  return useQuery({
    queryKey: movieKeys.popular(page),
    queryFn: () => fetchPopular(page),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
  })
}

export function useMovies(filters: MovieFilters, enabled = true) {
  return useQuery({
    queryKey: movieKeys.search(filters),
    queryFn: () => searchMovies(filters),
    placeholderData: keepPreviousData,
    staleTime: 2 * 60 * 1000,
    enabled,
  })
}

export function useMovieDetail(id: number) {
  return useQuery({
    queryKey: movieKeys.detail(id),
    queryFn: () => fetchMovieDetail(id),
    staleTime: 10 * 60 * 1000,
    enabled: !!id,
  })
}

export function useMovieCredits(id: number) {
  return useQuery({
    queryKey: movieKeys.credits(id),
    queryFn: () => fetchMovieCredits(id),
    staleTime: 10 * 60 * 1000,
    enabled: !!id,
  })
}

export function useMovieVideos(id: number) {
  return useQuery({
    queryKey: movieKeys.videos(id),
    queryFn: () => fetchMovieVideos(id),
    staleTime: 10 * 60 * 1000,
    enabled: !!id,
  })
}

export function useGenres() {
  return useQuery({
    queryKey: movieKeys.genres(),
    queryFn: fetchGenres,
    staleTime: 60 * 60 * 1000,
  })
}
