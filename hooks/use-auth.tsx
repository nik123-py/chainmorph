"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { useWeb3 } from "@/providers/web3-provider"
import { authApi, userApi } from "@/lib/api"

type User = {
  id: string
  address: string
  name?: string
  email?: string
  settings?: any
}

type AuthContextType = {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: () => Promise<void>
  logout: () => Promise<void>
  updateProfile: (data: { name?: string; email?: string; bio?: string }) => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: false,
  isAuthenticated: false,
  login: async () => {},
  logout: async () => {},
  updateProfile: async () => {},
})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { account, signer, isConnected } = useWeb3()
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  
  // Check if user is authenticated on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Skip if no token in localStorage
        const token = localStorage.getItem("auth_token")
        if (!token) {
          setIsLoading(false)
          return
        }
        
        // Verify token with backend
        const response = await authApi.verifyToken()
        if (response.success) {
          setUser(response.data.user)
        }
      } catch (error) {
        console.error("Auth check failed:", error)
        // Clear invalid token
        localStorage.removeItem("auth_token")
      } finally {
        setIsLoading(false)
      }
    }
    
    checkAuth()
  }, [])
  
  // Login with wallet
  const login = async () => {
    if (!account || !signer || !isConnected) {
      throw new Error("Wallet not connected")
    }
    
    try {
      setIsLoading(true)
      
      // Get nonce from backend
      const nonceResponse = await authApi.getNonce(account)
      const nonce = nonceResponse.data.nonce
      
      // Sign message with wallet
      const message = `ChainMorph Authentication\nNonce: ${nonce}`
      const signature = await signer.signMessage(message)
      
      // Authenticate with backend
      const authResponse = await authApi.connectWallet(account, signature)
      
      // Set user data
      setUser(authResponse.data.user)
      
      return authResponse
    } catch (error) {
      console.error("Login failed:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }
  
  // Logout
  const logout = async () => {
    try {
      setIsLoading(true)
      await authApi.logout()
      setUser(null)
    } catch (error) {
      console.error("Logout failed:", error)
    } finally {
      setIsLoading(false)
    }
  }
  
  // Update user profile
  const updateProfile = async (data: { name?: string; email?: string; bio?: string }) => {
    try {
      setIsLoading(true)
      const response = await userApi.updateProfile(data)
      setUser(response.data.user)
    } catch (error) {
      console.error("Profile update failed:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }
  
  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}