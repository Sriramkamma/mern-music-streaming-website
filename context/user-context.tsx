"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { User } from "@/types/user"

interface UserContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    const checkAuth = async () => {
      try {
        // In a real app, we would verify the token with the server
        const storedUser = localStorage.getItem("mucify_user")
        if (storedUser) {
          setUser(JSON.parse(storedUser))
        }
      } catch (error) {
        console.error("Authentication error:", error)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string) => {
    // In a real app, we would make an API call to authenticate
    // For demo purposes, we'll simulate a successful login

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const mockUser: User = {
      id: "user_1",
      name: "John Doe",
      email: email,
      avatar: "/placeholder.svg?height=200&width=200",
      likedSongs: [],
      playlists: [],
      following: [],
    }

    setUser(mockUser)
    localStorage.setItem("mucify_user", JSON.stringify(mockUser))

    return Promise.resolve()
  }

  const register = async (name: string, email: string, password: string) => {
    // In a real app, we would make an API call to register
    // For demo purposes, we'll simulate a successful registration

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const mockUser: User = {
      id: "user_" + Date.now(),
      name: name,
      email: email,
      avatar: "/placeholder.svg?height=200&width=200",
      likedSongs: [],
      playlists: [],
      following: [],
    }

    setUser(mockUser)
    localStorage.setItem("mucify_user", JSON.stringify(mockUser))

    return Promise.resolve()
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("mucify_user")
  }

  return (
    <UserContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
