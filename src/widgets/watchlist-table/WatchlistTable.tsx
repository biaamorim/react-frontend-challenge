import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  type SortingState,
  type ColumnDef,
  flexRender,
} from '@tanstack/react-table'
import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpDown, ArrowUp, ArrowDown, Trash2, Star } from 'lucide-react'
import { toast } from 'sonner'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/table'
import { Button } from '@/shared/ui/button'
import { Badge } from '@/shared/ui/badge'
import { buildImageUrl, formatDate, formatRating } from '@/shared/lib/utils'
import { useWatchlistStore } from '@/features/watchlist/model/watchlist.store'
import type { Movie } from '@/entities/movie/model/types'

interface WatchlistTableProps {
  genres: Record<number, string>
}

export function WatchlistTable({ genres }: WatchlistTableProps) {
  const { movies, removeMovie } = useWatchlistStore()
  const [sorting, setSorting] = useState<SortingState>([])

  const columns: ColumnDef<Movie>[] = [
    {
      id: 'poster',
      header: '',
      size: 60,
      cell: ({ row }) => (
        <Link to="/movie/$id" params={{ id: String(row.original.id) }}>
          <img
            src={buildImageUrl(row.original.poster_path, 'w92')}
            alt={row.original.title}
            className="h-16 w-11 object-cover rounded"
          />
        </Link>
      ),
      enableSorting: false,
    },
    {
      accessorKey: 'title',
      header: ({ column }) => (
        <SortableHeader
          label="Título"
          sorted={column.getIsSorted()}
          onClick={() => column.toggleSorting()}
        />
      ),
      cell: ({ row }) => (
        <Link
          to="/movie/$id"
          params={{ id: String(row.original.id) }}
          className="font-medium hover:underline line-clamp-2"
        >
          {row.original.title}
        </Link>
      ),
    },
    {
      id: 'genre',
      header: ({ column }) => (
        <SortableHeader
          label="Gênero"
          sorted={column.getIsSorted()}
          onClick={() => column.toggleSorting()}
        />
      ),
      accessorFn: (row) => {
        const name = genres[row.genre_ids[0]]
        return name ?? ''
      },
      cell: ({ row }) => {
        const genreNames = row.original.genre_ids
          .slice(0, 2)
          .map((id) => genres[id])
          .filter(Boolean)
        return (
          <div className="flex gap-1 flex-wrap">
            {genreNames.map((name) => (
              <Badge key={name} variant="secondary" className="text-xs">
                {name}
              </Badge>
            ))}
          </div>
        )
      },
    },
    {
      accessorKey: 'release_date',
      header: ({ column }) => (
        <SortableHeader
          label="Lançamento"
          sorted={column.getIsSorted()}
          onClick={() => column.toggleSorting()}
        />
      ),
      cell: ({ getValue }) => (
        <span className="text-sm text-muted-foreground">
          {formatDate(getValue<string>())}
        </span>
      ),
    },
    {
      accessorKey: 'vote_average',
      header: ({ column }) => (
        <SortableHeader
          label="Nota"
          sorted={column.getIsSorted()}
          onClick={() => column.toggleSorting()}
        />
      ),
      cell: ({ getValue }) => (
        <div className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
          <span className="font-medium text-sm">{formatRating(getValue<number>())}</span>
        </div>
      ),
    },
    {
      id: 'actions',
      header: 'Ações',
      cell: ({ row }) => (
        <Button
          variant="ghost"
          size="icon"
          className="text-destructive hover:text-destructive"
          onClick={() => {
            removeMovie(row.original.id)
            toast.success(`"${row.original.title}" removido da lista`)
          }}
          title="Remover da lista"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      ),
      enableSorting: false,
    },
  ]

  const table = useReactTable({
    data: movies,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} style={{ width: header.getSize() }}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                Sua lista está vazia
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}

interface SortableHeaderProps {
  label: string
  sorted: false | 'asc' | 'desc'
  onClick: () => void
}

function SortableHeader({ label, sorted, onClick }: SortableHeaderProps) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      className="-ml-3 h-8 font-medium"
    >
      {label}
      {sorted === 'asc' ? (
        <ArrowUp className="ml-1 h-3 w-3" />
      ) : sorted === 'desc' ? (
        <ArrowDown className="ml-1 h-3 w-3" />
      ) : (
        <ArrowUpDown className="ml-1 h-3 w-3 opacity-50" />
      )}
    </Button>
  )
}
