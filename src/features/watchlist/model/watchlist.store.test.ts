import { describe, it, expect, beforeEach } from 'vitest'
import { useWatchlistStore } from './watchlist.store'
import type { Movie } from '@/entities/movie/model/types'

const mockMovie: Movie = {
  id: 1,
  title: 'The Matrix',
  overview: 'A hacker discovers reality.',
  poster_path: '/matrix.jpg',
  backdrop_path: '/matrix-back.jpg',
  release_date: '1999-03-31',
  vote_average: 8.7,
  vote_count: 23000,
  genre_ids: [28, 878],
  popularity: 100,
  adult: false,
  original_language: 'en',
  original_title: 'The Matrix',
  video: false,
}

describe('useWatchlistStore', () => {
  beforeEach(() => {
    useWatchlistStore.setState({ movies: [] })
  })

  it('starts with an empty list', () => {
    const { movies } = useWatchlistStore.getState()
    expect(movies).toHaveLength(0)
  })

  it('adds a movie to the watchlist', () => {
    useWatchlistStore.getState().addMovie(mockMovie)
    expect(useWatchlistStore.getState().movies).toHaveLength(1)
    expect(useWatchlistStore.getState().movies[0].id).toBe(1)
  })

  it('does not add the same movie twice', () => {
    useWatchlistStore.getState().addMovie(mockMovie)
    useWatchlistStore.getState().addMovie(mockMovie)
    expect(useWatchlistStore.getState().movies).toHaveLength(1)
  })

  it('removes a movie from the watchlist', () => {
    useWatchlistStore.getState().addMovie(mockMovie)
    useWatchlistStore.getState().removeMovie(1)
    expect(useWatchlistStore.getState().movies).toHaveLength(0)
  })

  it('correctly reports if a movie is in the watchlist', () => {
    expect(useWatchlistStore.getState().isInWatchlist(1)).toBe(false)
    useWatchlistStore.getState().addMovie(mockMovie)
    expect(useWatchlistStore.getState().isInWatchlist(1)).toBe(true)
  })
})
