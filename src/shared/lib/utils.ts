import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return 'N/A'
  return new Date(dateStr).toLocaleDateString('pt-BR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatRating(rating: number): string {
  return rating.toFixed(1)
}

export function buildImageUrl(path: string | null, size = 'w500'): string {
  if (!path) return '/placeholder-movie.svg'
  return `https://image.tmdb.org/t/p/${size}${path}`
}
