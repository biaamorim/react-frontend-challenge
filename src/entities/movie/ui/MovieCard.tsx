import { Link } from '@tanstack/react-router'
import { Star, BookmarkPlus, BookmarkCheck } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/shared/ui/button'
import { Badge } from '@/shared/ui/badge'
import { buildImageUrl, formatRating } from '@/shared/lib/utils'
import { useWatchlistStore } from '@/features/watchlist/model/watchlist.store'
import type { Movie } from '../model/types'

interface MovieCardProps {
  movie: Movie
  genres?: Record<number, string>
}

export function MovieCard({ movie, genres = {} }: MovieCardProps) {
  const { addMovie, removeMovie, isInWatchlist } = useWatchlistStore()
  const inList = isInWatchlist(movie.id)

  const handleWatchlist = (e: React.MouseEvent) => {
    e.preventDefault()
    if (inList) {
      removeMovie(movie.id)
      toast.success(`"${movie.title}" removido da lista`)
    } else {
      addMovie(movie)
      toast.success(`"${movie.title}" adicionado à lista`)
    }
  }

  const genreNames = movie.genre_ids
    .slice(0, 2)
    .map((id) => genres[id])
    .filter(Boolean)

  return (
    <Link
      to="/movie/$id"
      params={{ id: String(movie.id) }}
      className="group relative flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1"
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={buildImageUrl(movie.poster_path)}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <Button
          variant="secondary"
          size="icon"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
          onClick={handleWatchlist}
          title={inList ? 'Remover da lista' : 'Adicionar à lista'}
        >
          {inList ? (
            <BookmarkCheck className="h-4 w-4 text-primary" />
          ) : (
            <BookmarkPlus className="h-4 w-4" />
          )}
        </Button>
        <div className="absolute bottom-2 left-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs text-white font-medium">{formatRating(movie.vote_average)}</span>
        </div>
      </div>

      <div className="p-3 flex flex-col gap-1 flex-1">
        <h3 className="font-semibold text-sm line-clamp-2 leading-tight">{movie.title}</h3>
        <div className="flex items-center gap-2 mt-auto pt-1">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium">{formatRating(movie.vote_average)}</span>
          </div>
          {movie.release_date && (
            <span className="text-xs text-muted-foreground">
              {movie.release_date.slice(0, 4)}
            </span>
          )}
        </div>
        {genreNames.length > 0 && (
          <div className="flex gap-1 flex-wrap">
            {genreNames.map((name) => (
              <Badge key={name} variant="secondary" className="text-xs px-1.5 py-0">
                {name}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
