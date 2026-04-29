import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  email: string
  name: string
}

interface AuthState {
  token: string | null
  user: User | null
  login: (email: string, password: string) => void
  logout: () => void
  isAuthenticated: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      login: (email: string, _password: string) => {
        const token = btoa(`${email}:${Date.now()}`)
        const name = email.split('@')[0]
        set({ token, user: { email, name } })
      },
      logout: () => set({ token: null, user: null }),
      isAuthenticated: () => !!get().token,
    }),
    {
      name: 'cinedash-auth',
    }
  )
)
