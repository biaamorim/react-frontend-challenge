import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { WatchlistTable } from './WatchlistTable'
import { useWatchlistStore } from '@/features/watchlist/model/watchlist.store'
import type { Movie } from '@/entities/movie/model/types'

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, ...props }: { children: React.ReactNode; [k: string]: unknown }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('sonner', () => ({ toast: { success: vi.fn() } }))

const movies: Movie[] = [
  {
    id: 1,
    title: 'Zootopia',
    overview: '',
    poster_path: null,
    backdrop_path: null,
    release_date: '2016-03-04',
    vote_average: 7.9,
    vote_count: 18000,
    genre_ids: [16, 35],
    popularity: 80,
    adult: false,
    original_language: 'en',
    original_title: 'Zootopia',
    video: false,
  },
  {
    id: 2,
    title: 'Avatar',
    overview: '',
    poster_path: null,
    backdrop_path: null,
    release_date: '2009-12-18',
    vote_average: 7.5,
    vote_count: 29000,
    genre_ids: [28, 878],
    popularity: 120,
    adult: false,
    original_language: 'en',
    original_title: 'Avatar',
    video: false,
  },
  {
    id: 3,
    title: 'Matrix',
    overview: '',
    poster_path: null,
    backdrop_path: null,
    release_date: '1999-03-31',
    vote_average: 8.7,
    vote_count: 23000,
    genre_ids: [28, 878],
    popularity: 100,
    adult: false,
    original_language: 'en',
    original_title: 'The Matrix',
    video: false,
  },
]

const genres = { 16: 'Animação', 35: 'Comédia', 28: 'Ação', 878: 'Ficção Científica' }

describe('WatchlistTable', () => {
  beforeEach(() => {
    useWatchlistStore.setState({ movies })
  })

  it('renders all movies in the list', () => {
    render(<WatchlistTable genres={genres} />)

    expect(screen.getByText('Zootopia')).toBeInTheDocument()
    expect(screen.getByText('Avatar')).toBeInTheDocument()
    expect(screen.getByText('Matrix')).toBeInTheDocument()
  })

  it('sorts by title ascending on first click', async () => {
    const user = userEvent.setup()
    render(<WatchlistTable genres={genres} />)

    await user.click(screen.getByRole('button', { name: /título/i }))

    const rows = screen.getAllByRole('row').slice(1)
    expect(within(rows[0]).getByText('Avatar')).toBeInTheDocument()
    expect(within(rows[1]).getByText('Matrix')).toBeInTheDocument()
    expect(within(rows[2]).getByText('Zootopia')).toBeInTheDocument()
  })

  it('sorts by title descending on second click', async () => {
    const user = userEvent.setup()
    render(<WatchlistTable genres={genres} />)

    await user.click(screen.getByRole('button', { name: /título/i }))
    await user.click(screen.getByRole('button', { name: /título/i }))

    const rows = screen.getAllByRole('row').slice(1)
    expect(within(rows[0]).getByText('Zootopia')).toBeInTheDocument()
    expect(within(rows[1]).getByText('Matrix')).toBeInTheDocument()
    expect(within(rows[2]).getByText('Avatar')).toBeInTheDocument()
  })

  it('sorts by rating descending on first click', async () => {
    const user = userEvent.setup()
    render(<WatchlistTable genres={genres} />)

    await user.click(screen.getByRole('button', { name: /nota/i }))

    const rows = screen.getAllByRole('row').slice(1)
    expect(within(rows[0]).getByText('Matrix')).toBeInTheDocument()
  })

  it('removes a movie from the list when clicking the delete button', async () => {
    const user = userEvent.setup()
    render(<WatchlistTable genres={genres} />)

    const deleteButtons = screen.getAllByTitle('Remover da lista')
    await user.click(deleteButtons[0])

    expect(useWatchlistStore.getState().movies).toHaveLength(2)
  })

  it('shows empty state when list is empty', () => {
    useWatchlistStore.setState({ movies: [] })
    render(<WatchlistTable genres={genres} />)

    expect(screen.getByText('Sua lista está vazia')).toBeInTheDocument()
  })
})
