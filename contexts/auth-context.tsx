"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"

interface User {
  id: string
  username: string
  login: string;
  loginid: string;
  email: string
  avatar?: string
  plan?: string
  credits?: number
  free_credits?: number
  validity?: string
  createdAt?: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (authData: {
    token: string
    username: string
    email?: string
    avatar?: string
    login: string
    loginid: string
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
    async (authData: {
      token: string
      username: string
      email?: string
      avatar?: string
      login: string
      loginid: string
    }) => {
      try {
        console.log("[Chitrolekha] Starting login process with token")
        
        // Store token first
        setToken(authData.token)
        localStorage.setItem("chitrolekha_token", authData.token)

        // Fetch user profile with the token to get full user data
        const response = await fetch(`${API_BASE_URL}/api/user/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authData.token}`,
          },
        })

        console.log("[Chitrolekha] API response status:", response.status)
        const data = await response.json()
        console.log("[Chitrolekha] API response data:", data)

        // Check if response has success field
        if (data.success && data.user) {
          const authUser = data.user
          console.log("[Chitrolekha] Login successful, setting user")
          setUser(authUser)
          localStorage.setItem("chitrolekha_user", JSON.stringify(authUser))
        } else {
          throw new Error(data.error || "Failed to fetch user profile")
        }
      } catch (error) {
        console.error("[Chitrolekha] Login error:", error)
        // Clear auth state on error
        setToken(null)
        setUser(null)
        localStorage.removeItem("chitrolekha_token")
        localStorage.removeItem("chitrolekha_user")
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
