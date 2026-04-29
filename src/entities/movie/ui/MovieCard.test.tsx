import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MovieCard } from './MovieCard'
import type { Movie } from '../model/types'

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('@/features/watchlist/model/watchlist.store', () => ({
  useWatchlistStore: () => ({
    addMovie: vi.fn(),
    removeMovie: vi.fn(),
    isInWatchlist: () => false,
  }),
}))

vi.mock('sonner', () => ({
  toast: { success: vi.fn() },
}))

const mockMovie: Movie = {
  id: 42,
  title: 'Inception',
  overview: 'Dreams within dreams.',
  poster_path: '/inception.jpg',
  backdrop_path: null,
  release_date: '2010-07-16',
  vote_average: 8.8,
  vote_count: 35000,
  genre_ids: [28, 878, 12],
  popularity: 200,
  adult: false,
  original_language: 'en',
  original_title: 'Inception',
  video: false,
}

const genres: Record<number, string> = {
  28: 'Ação',
  878: 'Ficção Científica',
  12: 'Aventura',
}

describe('MovieCard', () => {
  it('renders the movie title', () => {
    render(<MovieCard movie={mockMovie} genres={genres} />)
    expect(screen.getByText('Inception')).toBeInTheDocument()
  })

  it('renders the movie rating', () => {
    render(<MovieCard movie={mockMovie} genres={genres} />)
    const ratings = screen.getAllByText('8.8')
    expect(ratings.length).toBeGreaterThan(0)
  })

  it('renders the release year', () => {
    render(<MovieCard movie={mockMovie} genres={genres} />)
    expect(screen.getByText('2010')).toBeInTheDocument()
  })

  it('renders genre badges', () => {
    render(<MovieCard movie={mockMovie} genres={genres} />)
    expect(screen.getByText('Ação')).toBeInTheDocument()
  })
})
