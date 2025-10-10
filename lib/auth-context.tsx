"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { authDB, type User } from "./local-db"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const refreshUser = () => {
    const currentUser = authDB.getCurrentUser()
    setUser(currentUser)
    setIsLoading(false)
  }

  useEffect(() => {
    refreshUser()
  }, [])

  const login = async (email: string, password: string) => {
    const loggedUser = authDB.login(email, password)

    if (!loggedUser) {
      throw new Error("Email ou senha inválidos")
    }

    authDB.setCurrentUser(loggedUser.id)
    setUser(loggedUser)
  }

  const logout = async () => {
    authDB.logout()
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, isLoading, login, logout, refreshUser }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
