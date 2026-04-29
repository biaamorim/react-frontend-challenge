import { Film } from 'lucide-react'
import { MovieCard } from '@/entities/movie/ui/MovieCard'
import { MovieCardSkeleton } from '@/entities/movie/ui/MovieCardSkeleton'
import type { Movie } from '@/entities/movie/model/types'

interface MovieGridProps {
  movies: Movie[]
  isLoading: boolean
  error: Error | null
  genres?: Record<number, string>
}

export function MovieGrid({ movies, isLoading, error, genres = {} }: MovieGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {Array.from({ length: 18 }).map((_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <Film className="h-12 w-12 text-muted-foreground" />
        <p className="text-muted-foreground">Erro ao carregar filmes. Tente novamente.</p>
      </div>
    )
  }

  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <Film className="h-12 w-12 text-muted-foreground" />
        <p className="text-lg font-medium">Nenhum filme encontrado</p>
        <p className="text-muted-foreground text-sm">Tente ajustar os filtros ou a busca</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} genres={genres} />
      ))}
    </div>
  )
}
