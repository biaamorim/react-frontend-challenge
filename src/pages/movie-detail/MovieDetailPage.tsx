import { useParams, Link } from '@tanstack/react-router'
import {
  ArrowLeft,
  Star,
  Clock,
  Calendar,
  BookmarkPlus,
  BookmarkCheck,
  ExternalLink,
} from 'lucide-react'
import { toast } from 'sonner'
import { Navbar } from '@/widgets/navbar/Navbar'
import { Button } from '@/shared/ui/button'
import { Badge } from '@/shared/ui/badge'
import { Skeleton } from '@/shared/ui/skeleton'
import { Avatar, AvatarImage, AvatarFallback } from '@/shared/ui/avatar'
import { Separator } from '@/shared/ui/separator'
import { useMovieDetail, useMovieCredits, useMovieVideos } from '@/entities/movie/api/movie.queries'
import { useWatchlistStore } from '@/features/watchlist/model/watchlist.store'
import { buildImageUrl, formatDate, formatRating } from '@/shared/lib/utils'

export function MovieDetailPage() {
  const { id } = useParams({ from: '/movie/$id' })
  const movieId = Number(id)

  const { data: movie, isLoading: loadingMovie, error } = useMovieDetail(movieId)
  const { data: credits, isLoading: loadingCredits } = useMovieCredits(movieId)
  const { data: videos } = useMovieVideos(movieId)

  const { addMovie, removeMovie, isInWatchlist } = useWatchlistStore()
  const inList = isInWatchlist(movieId)

  const trailer = videos?.results.find(
    (v) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser') && v.official
  ) ?? videos?.results.find((v) => v.site === 'YouTube')

  const handleWatchlist = () => {
    if (!movie) return
    if (inList) {
      removeMovie(movie.id)
      toast.success(`"${movie.title}" removido da lista`)
    } else {
      const movieForList = {
        ...movie,
        genre_ids: movie.genres.map((g) => g.id),
        popularity: 0,
        adult: false,
        original_language: movie.original_language,
        original_title: movie.original_title,
        video: false,
      }
      addMovie(movieForList)
      toast.success(`"${movie.title}" adicionado à lista`)
    }
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground">Erro ao carregar o filme.</p>
          <Button asChild className="mt-4" variant="outline">
            <Link to="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {loadingMovie ? (
        <MovieDetailSkeleton />
      ) : movie ? (
        <>
          {movie.backdrop_path && (
            <div className="relative h-64 md:h-96 overflow-hidden">
              <img
                src={buildImageUrl(movie.backdrop_path, 'original')}
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            </div>
          )}

          <main className="container mx-auto px-4 py-6 space-y-8">
            <Button variant="outline" size="sm" asChild>
              <Link to="/dashboard">
                <ArrowLeft className="h-4 w-4" />
                Voltar
              </Link>
            </Button>

            <div className="grid md:grid-cols-[200px_1fr] gap-8">
              <div className="hidden md:block">
                <img
                  src={buildImageUrl(movie.poster_path, 'w342')}
                  alt={movie.title}
                  className="w-full rounded-lg shadow-lg"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold leading-tight">{movie.title}</h1>
                  {movie.tagline && (
                    <p className="text-muted-foreground italic mt-1">"{movie.tagline}"</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{formatRating(movie.vote_average)}</span>
                    <span className="text-muted-foreground">
                      ({movie.vote_count.toLocaleString('pt-BR')} votos)
                    </span>
                  </div>
                  {movie.runtime && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{movie.runtime}min</span>
                    </div>
                  )}
                  {movie.release_date && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(movie.release_date)}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((g) => (
                    <Badge key={g.id} variant="secondary">
                      {g.name}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button onClick={handleWatchlist} variant={inList ? 'secondary' : 'default'}>
                    {inList ? (
                      <>
                        <BookmarkCheck className="h-4 w-4" />
                        Na Minha Lista
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="h-4 w-4" />
                        Adicionar à Lista
                      </>
                    )}
                  </Button>
                  {movie.homepage && (
                    <Button variant="outline" asChild>
                      <a href={movie.homepage} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        Site oficial
                      </a>
                    </Button>
                  )}
                </div>

                {movie.overview && (
                  <div>
                    <h2 className="text-lg font-semibold mb-2">Sinopse</h2>
                    <p className="text-muted-foreground leading-relaxed">{movie.overview}</p>
                  </div>
                )}
              </div>
            </div>

            {trailer && (
              <>
                <Separator />
                <div>
                  <h2 className="text-xl font-semibold mb-4">Trailer</h2>
                  <div className="relative aspect-video max-w-3xl rounded-lg overflow-hidden shadow-lg">
                    <iframe
                      src={`https://www.youtube.com/embed/${trailer.key}`}
                      title={trailer.name}
                      className="absolute inset-0 w-full h-full"
                      allowFullScreen
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  </div>
                </div>
              </>
            )}

            {!loadingCredits && (credits?.cast ?? []).length > 0 && (
              <>
                <Separator />
                <div>
                  <h2 className="text-xl font-semibold mb-4">Elenco Principal</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {credits!.cast.slice(0, 12).map((member) => (
                      <div key={member.id} className="flex flex-col items-center gap-2 text-center">
                        <Avatar className="h-16 w-16">
                          <AvatarImage
                            src={buildImageUrl(member.profile_path, 'w185')}
                            alt={member.name}
                          />
                          <AvatarFallback className="text-xs">
                            {member.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-xs font-medium line-clamp-1">{member.name}</p>
                          <p className="text-xs text-muted-foreground line-clamp-1">
                            {member.character}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </main>
        </>
      ) : null}
    </div>
  )
}

function MovieDetailSkeleton() {
  return (
    <main className="container mx-auto px-4 py-6 space-y-6">
      <Skeleton className="h-9 w-24" />
      <div className="grid md:grid-cols-[200px_1fr] gap-8">
        <Skeleton className="hidden md:block aspect-[2/3]" />
        <div className="space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-20" />
          </div>
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    </main>
  )
}
