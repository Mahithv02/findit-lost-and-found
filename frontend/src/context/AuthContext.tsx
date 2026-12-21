import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'

import type { AuthUser } from '../types/auth'

interface AuthContextType {
  user: AuthUser | null
  token: string | null
  login: (user: AuthUser, token: string) => void
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    () => sessionStorage.getItem('findit_token'),
  )

  const [user, setUser] = useState<AuthUser | null>(() => {
    const savedUser = sessionStorage.getItem('findit_user')
    return savedUser ? JSON.parse(savedUser) as AuthUser : null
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

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}
