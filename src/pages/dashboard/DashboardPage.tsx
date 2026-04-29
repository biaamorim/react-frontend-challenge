import { useState } from 'react'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { Navbar } from '@/widgets/navbar/Navbar'
import { MovieGrid } from '@/widgets/movie-grid/MovieGrid'
import { FilterPanel } from '@/widgets/filter-panel/FilterPanel'
import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { useMovies, useTrending, useGenres } from '@/entities/movie/api/movie.queries'

interface Filters {
  genreId?: number
  year?: number
  minRating?: number
}

export function DashboardPage() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState<Filters>({})
  const debouncedQuery = useDebounce(query, 300)

  const { data: genresData } = useGenres()
  const genreMap = Object.fromEntries(
    (genresData?.genres ?? []).map((g) => [g.id, g.name])
  )

  const hasFilters = !!(debouncedQuery || filters.genreId || filters.year || filters.minRating)

  const trendingQuery = useTrending(page)
  const searchQuery = useMovies(
    { query: debouncedQuery, ...filters, page },
    hasFilters
  )

  const activeQuery = hasFilters ? searchQuery : trendingQuery
  const movies = activeQuery.data?.results ?? []
  const totalPages = Math.min(activeQuery.data?.total_pages ?? 1, 500)

  const handleFiltersChange = (newFilters: Filters) => {
    setFilters(newFilters)
    setPage(1)
  }

  const handleQueryChange = (value: string) => {
    setQuery(value)
    setPage(1)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">
            {debouncedQuery ? `Resultados para "${debouncedQuery}"` : 'Filmes em Alta'}
          </h1>
          <p className="text-muted-foreground">
            {activeQuery.data
              ? `${activeQuery.data.total_results.toLocaleString('pt-BR')} filmes encontrados`
              : 'Carregando...'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar filmes..."
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              className="pl-9"
            />
          </div>
          <FilterPanel filters={filters} onChange={handleFiltersChange} />
        </div>

        <MovieGrid
          movies={movies}
          isLoading={activeQuery.isLoading}
          error={activeQuery.error}
          genres={genreMap}
        />

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1 || activeQuery.isFetching}
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </Button>
            <span className="text-sm text-muted-foreground">
              Página {page} de {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages || activeQuery.isFetching}
            >
              Próxima
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}
