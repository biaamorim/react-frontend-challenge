import { MovieCard } from '@/entities/movie/ui/MovieCard'
import { useWatchlistStore } from '@/features/watchlist/model/watchlist.store'
import type { Movie } from '@/entities/movie/model/types'

interface WatchlistGridProps {
  genres: Record<number, string>
}

export function WatchlistGrid({ genres }: WatchlistGridProps) {
  const movies = useWatchlistStore((s) => s.movies)

  if (!movies.length) {
    return (
      <div className="flex h-40 items-center justify-center rounded-md border text-muted-foreground">
        Sua lista está vazia
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {movies.map((movie: Movie) => (
        <MovieCard key={movie.id} movie={movie} genres={genres} />
      ))}
    </div>
  )
}
