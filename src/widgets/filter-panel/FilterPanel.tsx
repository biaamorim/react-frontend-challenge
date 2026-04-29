import { X } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'
import { useGenres } from '@/entities/movie/api/movie.queries'

const CURRENT_YEAR = new Date().getFullYear()
const YEARS = Array.from({ length: 30 }, (_, i) => CURRENT_YEAR - i)
const RATINGS = [6, 7, 7.5, 8, 8.5, 9]

interface Filters {
  genreId?: number
  year?: number
  minRating?: number
}

interface FilterPanelProps {
  filters: Filters
  onChange: (filters: Filters) => void
}

export function FilterPanel({ filters, onChange }: FilterPanelProps) {
  const { data: genresData } = useGenres()
  const genres = genresData?.genres ?? []

  const hasActiveFilters = !!(filters.genreId || filters.year || filters.minRating)

  const clearFilters = () => onChange({ genreId: undefined, year: undefined, minRating: undefined })

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select
        value={filters.genreId ? String(filters.genreId) : 'all'}
        onValueChange={(v) => onChange({ ...filters, genreId: v !== 'all' ? Number(v) : undefined })}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Gênero" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os gêneros</SelectItem>
          {genres.map((g) => (
            <SelectItem key={g.id} value={String(g.id)}>
              {g.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.year ? String(filters.year) : 'all'}
        onValueChange={(v) => onChange({ ...filters, year: v !== 'all' ? Number(v) : undefined })}
      >
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Ano" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os anos</SelectItem>
          {YEARS.map((y) => (
            <SelectItem key={y} value={String(y)}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.minRating ? String(filters.minRating) : 'all'}
        onValueChange={(v) =>
          onChange({ ...filters, minRating: v !== 'all' ? Number(v) : undefined })
        }
      >
        <SelectTrigger className="w-36">
          <SelectValue placeholder="Nota mínima" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Qualquer nota</SelectItem>
          {RATINGS.map((r) => (
            <SelectItem key={r} value={String(r)}>
              ⭐ {r}+
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1">
          <X className="h-3 w-3" />
          Limpar filtros
        </Button>
      )}
    </div>
  )
}
