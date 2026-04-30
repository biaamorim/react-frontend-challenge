import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Movie } from '@/entities/movie/model/types'

interface WatchlistState {
  movies: Movie[]
  addMovie: (movie: Movie) => void
  removeMovie: (id: number) => void
  isInWatchlist: (id: number) => boolean
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      movies: [],
      addMovie: (movie) => {
        if (!get().isInWatchlist(movie.id)) {
          set((s) => ({ movies: [...s.movies, movie] }))
        }
      },
      removeMovie: (id) =>
        set((s) => ({ movies: s.movies.filter((m) => m.id !== id) })),
      isInWatchlist: (id) => get().movies.some((m) => m.id === id),
    }),
    { name: 'cinedash-watchlist' }
  )
)
