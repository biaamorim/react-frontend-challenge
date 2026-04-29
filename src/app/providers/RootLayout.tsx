import { Outlet } from '@tanstack/react-router'
import { useEffect } from 'react'
import { Toaster } from 'sonner'
import { useThemeStore } from '@/features/theme-toggle/model/theme.store'

export function RootLayout() {
  const theme = useThemeStore((s) => s.theme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(theme)
  }, [theme])

  return (
    <>
      <Outlet />
      <Toaster richColors position="top-right" />
    </>
  )
}
