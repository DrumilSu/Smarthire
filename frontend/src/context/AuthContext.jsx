import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)

const API_BASE = import.meta.env.VITE_API_URL || '/api'

// ─── Demo / offline mock auth ──────────────────────────────────────────────
const DEMO_USER = {
  _id: 'demo-001',
  name: 'Alex Recruiter',
  email: 'demo@smarthire.ai',
  company: 'SmartHire Demo',
  role: 'recruiter',
  plan: 'professional',
}

function mockToken(user) {
  return 'demo_token_' + btoa(JSON.stringify({ id: user._id, exp: Date.now() + 86400000 }))
}

function saveLocalUser(user) {
  localStorage.setItem('smarthire_mock_user', JSON.stringify(user))
}

function loadLocalUser() {
  try {
    const raw = localStorage.getItem('smarthire_mock_user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

// ─── Provider ─────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState(() => localStorage.getItem('smarthire_token'))
  const [offlineMode, setOfflineMode] = useState(false)

  useEffect(() => {
    if (token) {
      if (token.startsWith('demo_token_')) {
        // Offline / demo mode — restore user from localStorage
        const savedUser = loadLocalUser()
        setUser(savedUser || DEMO_USER)
        setOfflineMode(true)
        setLoading(false)
      } else {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
        fetchUser()
      }
    } else {
      setLoading(false)
    }
  }, [token])

  const fetchUser = async () => {
    try {
      const { data } = await axios.get(`${API_BASE}/auth/me`)
      setUser(data.user)
      setOfflineMode(false)
    } catch {
      // Backend unreachable — check localStorage for a saved offline user
      const savedUser = loadLocalUser()
      if (savedUser) {
        setUser(savedUser)
        setOfflineMode(true)
      } else {
        logout()
      }
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    // Try real backend first
    try {
      const { data } = await axios.post(`${API_BASE}/auth/login`, { email, password })
      const { token: newToken, user: newUser } = data
      localStorage.setItem('smarthire_token', newToken)
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
      setToken(newToken)
      setUser(newUser)
      setOfflineMode(false)
      return newUser
    } catch (err) {
      // Backend offline OR demo credentials → fallback to offline auth
      const isNetworkErr = !err.response || err.code === 'ERR_NETWORK' || err.code === 'ECONNREFUSED'
      const isDemoCreds = email === 'demo@smarthire.ai'

      if (isNetworkErr || isDemoCreds) {
        // In offline mode: accept any password for any email
        const mockUser = {
          ...DEMO_USER,
          name: isDemoCreds ? DEMO_USER.name : email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          email,
        }
        const fakeToken = mockToken(mockUser)
        localStorage.setItem('smarthire_token', fakeToken)
        saveLocalUser(mockUser)
        setToken(fakeToken)
        setUser(mockUser)
        setOfflineMode(true)
        return mockUser
      }
      throw err
    }
  }

  const register = async (name, email, password, company) => {
    // Try real backend first
    try {
      const { data } = await axios.post(`${API_BASE}/auth/register`, { name, email, password, company })
      const { token: newToken, user: newUser } = data
      localStorage.setItem('smarthire_token', newToken)
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
      setToken(newToken)
      setUser(newUser)
      setOfflineMode(false)
      return newUser
    } catch (err) {
      // Backend offline → create local account
      const isNetworkErr = !err.response || err.code === 'ERR_NETWORK' || err.code === 'ECONNREFUSED'
      if (isNetworkErr) {
        const mockUser = {
          _id: 'local_' + Date.now(),
          name: name || 'Recruiter',
          email,
          company: company || 'My Company',
          role: 'recruiter',
          plan: 'starter',
        }
        const fakeToken = mockToken(mockUser)
        localStorage.setItem('smarthire_token', fakeToken)
        saveLocalUser(mockUser)
        setToken(fakeToken)
        setUser(mockUser)
        setOfflineMode(true)
        return mockUser
      }
      throw err
    }
  }

  const logout = useCallback(() => {
    localStorage.removeItem('smarthire_token')
    localStorage.removeItem('smarthire_mock_user')
    delete axios.defaults.headers.common['Authorization']
    setToken(null)
    setUser(null)
    setOfflineMode(false)
  }, [])

  const value = {
    user,
    loading,
    token,
    login,
    register,
    logout,
    offlineMode,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
