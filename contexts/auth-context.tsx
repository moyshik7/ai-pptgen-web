"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"

interface User {
  id: string
  username: string
  email: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (discordData: {
    discordId: string
    username: string
    email: string
    avatar?: string
  }) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const storedToken = localStorage.getItem("chitrolekha_token")
    const storedUser = localStorage.getItem("chitrolekha_user")

    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = useCallback(
    async (discordData: {
      discordId: string
      username: string
      email: string
      avatar?: string
    }) => {
      try {
        console.log("[Chitrolekha] Calling login API with:", discordData)
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(discordData),
        })

        console.log("[Chitrolekha] API response status:", response.status)
        const data = await response.json()
        console.log("[Chitrolekha] API response data:", data)

        // Check if response has success field, or if it directly has token/user
        const isSuccess = data.success === true || (data.token && data.user) || response.ok

        if (isSuccess) {
          const authToken = data.token || data.access_token || data.jwt
          const authUser = data.user || {
            id: discordData.discordId,
            username: discordData.username,
            email: discordData.email,
            avatar: discordData.avatar,
          }

          console.log("[Chitrolekha] Login successful, setting token and user")
          setToken(authToken)
          setUser(authUser)
          localStorage.setItem("chitrolekha_token", authToken)
          localStorage.setItem("chitrolekha_user", JSON.stringify(authUser))
        } else {
          throw new Error(data.message || data.error || "Login failed")
        }
      } catch (error) {
        console.error("[Chitrolekha] Login error:", error)
        throw error
      }
    },
    [],
  )

  const logout = useCallback(() => {
    setToken(null)
    setUser(null)
    localStorage.removeItem("chitrolekha_token")
    localStorage.removeItem("chitrolekha_user")
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        logout,
        isAuthenticated: !!token && !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
