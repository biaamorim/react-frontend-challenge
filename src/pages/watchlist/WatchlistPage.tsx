import { useState } from 'react'
import { BookMarked, LayoutGrid, LayoutList } from 'lucide-react'
import { Navbar } from '@/widgets/navbar/Navbar'
import { WatchlistTable } from '@/widgets/watchlist-table/WatchlistTable'
import { WatchlistGrid } from '@/widgets/watchlist-grid/WatchlistGrid'
import { useWatchlistStore } from '@/features/watchlist/model/watchlist.store'
import { useGenres } from '@/entities/movie/api/movie.queries'
import { Button } from '@/shared/ui/button'

type ViewMode = 'table' | 'grid'

export function WatchlistPage() {
  const movies = useWatchlistStore((s) => s.movies)
  const { data: genresData } = useGenres()
  const genreMap = Object.fromEntries(
    (genresData?.genres ?? []).map((g) => [g.id, g.name])
  )

  const [view, setView] = useState<ViewMode>('table')

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookMarked className="h-7 w-7" />
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Minha Lista</h1>
              <p className="text-muted-foreground">
                {movies.length === 0
                  ? 'Sua lista está vazia'
                  : `${movies.length} filme${movies.length === 1 ? '' : 's'} na lista`}
              </p>
            </div>
          </div>

          <div className="flex items-center rounded-md border p-0.5">
            <Button
              variant={view === 'table' ? 'secondary' : 'ghost'}
              size="icon"
              className="h-8 w-8"
              onClick={() => setView('table')}
              title="Visualização em tabela"
            >
              <LayoutList className="h-4 w-4" />
            </Button>
            <Button
              variant={view === 'grid' ? 'secondary' : 'ghost'}
              size="icon"
              className="h-8 w-8"
              onClick={() => setView('grid')}
              title="Visualização em cards"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {view === 'table' ? (
          <WatchlistTable genres={genreMap} />
        ) : (
          <WatchlistGrid genres={genreMap} />
        )}
      </main>
    </div>
  )
}
