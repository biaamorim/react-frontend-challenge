import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MovieCard } from '@/entities/movie/ui/MovieCard'
import { useWatchlistStore } from './watchlist.store'
import type { Movie } from '@/entities/movie/model/types'

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, ...props }: { children: React.ReactNode; [k: string]: unknown }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('sonner', () => ({ toast: { success: vi.fn() } }))

const movie: Movie = {
  id: 99,
  title: 'Interstellar',
  overview: 'A team travels through a wormhole.',
  poster_path: '/interstellar.jpg',
  backdrop_path: null,
  release_date: '2014-11-07',
  vote_average: 8.6,
  vote_count: 30000,
  genre_ids: [18, 878],
  popularity: 150,
  adult: false,
  original_language: 'en',
  original_title: 'Interstellar',
  video: false,
}

describe('watchlist flow', () => {
  beforeEach(() => {
    useWatchlistStore.setState({ movies: [] })
  })

  it('adds a movie to the watchlist when clicking the bookmark button', async () => {
    const user = userEvent.setup()
    render(<MovieCard movie={movie} />)

    expect(useWatchlistStore.getState().isInWatchlist(99)).toBe(false)

    await user.click(screen.getByTitle('Adicionar à lista'))

    expect(useWatchlistStore.getState().isInWatchlist(99)).toBe(true)
    expect(useWatchlistStore.getState().movies).toHaveLength(1)
  })

  it('removes a movie from the watchlist when clicking the button again', async () => {
    useWatchlistStore.setState({ movies: [movie] })

    const user = userEvent.setup()
    render(<MovieCard movie={movie} />)

    await user.click(screen.getByTitle('Remover da lista'))

    expect(useWatchlistStore.getState().isInWatchlist(99)).toBe(false)
    expect(useWatchlistStore.getState().movies).toHaveLength(0)
  })

  it('does not duplicate a movie added twice', async () => {
    const user = userEvent.setup()
    render(<MovieCard movie={movie} />)

    await user.click(screen.getByTitle('Adicionar à lista'))
    useWatchlistStore.getState().addMovie(movie)

    expect(useWatchlistStore.getState().movies).toHaveLength(1)
  })
})
