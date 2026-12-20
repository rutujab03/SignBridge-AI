import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

// Demo mode flag - set to true to test without backend
const DEMO_MODE = true

const DEMO_USER = {
  id: 'demo-user-123',
  name: 'Demo User',
  email: 'demo@example.com',
  created_at: new Date().toISOString()
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    const token = localStorage.getItem('token')
    if (token) {
      if (DEMO_MODE) {
        // Demo mode: check for demo token
        if (token === 'demo-token') {
          setUser(DEMO_USER)
        } else {
          localStorage.removeItem('token')
        }
      } else {
        // Production mode: call API
        try {
          const response = await api.get('/auth/profile')
          setUser(response.data)
        } catch (error) {
          localStorage.removeItem('token')
        }
      }
    }
    setLoading(false)
  }

  const login = async (email, password) => {
    if (DEMO_MODE) {
      // Demo mode: accept any credentials
      const demoToken = 'demo-token'
      localStorage.setItem('token', demoToken)
      setUser(DEMO_USER)
      return { token: demoToken, user: DEMO_USER }
    } else {
      // Production mode: call API
      const response = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', response.data.token)
      setUser(response.data.user)
      return response.data
    }
  }

  const register = async (name, email, password) => {
    if (DEMO_MODE) {
      // Demo mode: create demo user with provided name
      const demoUser = { ...DEMO_USER, name, email }
      const demoToken = 'demo-token'
      localStorage.setItem('token', demoToken)
      setUser(demoUser)
      return { token: demoToken, user: demoUser }
    } else {
      // Production mode: call API
      const response = await api.post('/auth/register', { name, email, password })
      localStorage.setItem('token', response.data.token)
      setUser(response.data.user)
      return response.data
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, checkAuth, demoMode: DEMO_MODE }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
