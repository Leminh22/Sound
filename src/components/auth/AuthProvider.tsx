'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'

type AppUser = { id: string | number; email: string; fullName: string }
type AuthContextValue = {
  user: AppUser | null
  loading: boolean
  refresh: () => Promise<void>
  logout: () => Promise<void>
}
const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null)
  const [loading, setLoading] = useState(true)
  const refresh = useCallback(async () => {
    try {
      const response = await fetch('/api/app-auth/session', { credentials: 'include', cache: 'no-store' })
      if (!response.ok) throw new Error('Không thể kiểm tra phiên đăng nhập.')
      const data = await response.json()
      setUser(data.user ?? null)
    } finally {
      setLoading(false)
    }
  }, [])
  useEffect(() => { refresh().catch(() => setUser(null)) }, [refresh])

  async function logout() {
    const response = await fetch('/api/app-auth/logout', { method: 'POST', credentials: 'include' })
    if (!response.ok) throw new Error('Chưa thể đăng xuất. Vui lòng thử lại.')
    setUser(null)
  }
  return <AuthContext.Provider value={{ user, loading, refresh, logout }}>{children}</AuthContext.Provider>
}

export function useAppAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('AuthProvider is required')
  return context
}
