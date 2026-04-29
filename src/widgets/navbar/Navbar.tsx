import { Link, useNavigate } from '@tanstack/react-router'
import { Film, BookMarked, LayoutDashboard, LogOut, User } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { Separator } from '@/shared/ui/separator'
import { ThemeToggle } from '@/features/theme-toggle/ui/ThemeToggle'
import { useAuthStore } from '@/entities/user/model/auth.store'
import { useWatchlistStore } from '@/features/watchlist/model/watchlist.store'
import { Badge } from '@/shared/ui/badge'

export function Navbar() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const watchlistCount = useWatchlistStore((s) => s.movies.length)

  const handleLogout = () => {
    logout()
    void navigate({ to: '/login' })
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="flex items-center gap-2 font-bold text-lg">
            <Film className="h-6 w-6" />
            <span>CineDash</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            <Button variant="ghost" asChild size="sm">
              <Link to="/dashboard" activeProps={{ className: 'bg-accent' }}>
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
            </Button>
            <Button variant="ghost" asChild size="sm" className="relative">
              <Link to="/watchlist" activeProps={{ className: 'bg-accent' }}>
                <BookMarked className="h-4 w-4" />
                Minha Lista
                {watchlistCount > 0 && (
                  <Badge className="ml-1 h-5 min-w-5 px-1 text-xs">
                    {watchlistCount}
                  </Badge>
                )}
              </Link>
            </Button>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Separator orientation="vertical" className="h-6" />
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground hidden sm:inline">
              {user?.name}
            </span>
          </div>
          <Button variant="ghost" size="icon" onClick={handleLogout} title="Sair">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}
