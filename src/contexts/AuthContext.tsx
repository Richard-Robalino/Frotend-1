import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import * as Auth from '@api/auth'
import { setTokens, clearTokens, getTokens } from '@utils/tokens'
import { jwtDecode } from 'jwt-decode'
import type { Role, User } from '@api/types'

type AuthState = {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  googleLogin: (idToken: string) => Promise<void>
  register: (input: any) => Promise<void>
  logout: () => Promise<void>
}

const Ctx = createContext<AuthState>(null as any)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Try to bootstrap from tokens
    const { accessToken } = getTokens()
    if (accessToken) {
      try {
        const decoded: any = jwtDecode(accessToken)
        setUser({ id: decoded.sub, role: decoded.role as Role, nombre: '', apellido: '', email: '' })
      } catch {}
    }
    setLoading(false)
  }, [])

  const value = useMemo<AuthState>(() => ({
    user,
    loading,
    async login(email, password) {
      const res = await Auth.login({ email, password })
      setTokens(res.accessToken, res.refreshToken)
      setUser(res.user)
    },
    async googleLogin(idToken: string) {
      const res = await Auth.googleSignIn(idToken)
      setTokens(res.accessToken, res.refreshToken)
      setUser(res.user)
    },
    async register(input: any) {
      await Auth.registerClient(input)
    },
    async logout() {
      try { await Auth.logout() } catch {}
      clearTokens()
      setUser(null)
    }
  }), [user, loading])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAuth() {
  return useContext(Ctx)
}
