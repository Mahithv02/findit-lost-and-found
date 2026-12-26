import {
  useState,
  type ReactNode,
} from 'react'

import type { AuthUser } from '../types/auth'
import { AuthContext } from './AuthContextValue'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    () => sessionStorage.getItem('findit_token'),
  )

  const [user, setUser] = useState<AuthUser | null>(() => {
    const savedUser = sessionStorage.getItem('findit_user')
    return savedUser ? (JSON.parse(savedUser) as AuthUser) : null
  })

  const login = (userData: AuthUser, jwtToken: string) => {
    sessionStorage.setItem('findit_token', jwtToken)
    sessionStorage.setItem('findit_user', JSON.stringify(userData))

    setToken(jwtToken)
    setUser(userData)
  }

  const logout = () => {
    sessionStorage.removeItem('findit_token')
    sessionStorage.removeItem('findit_user')

    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: Boolean(token && user),
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
