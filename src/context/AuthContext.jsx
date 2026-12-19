import { useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api'
import { AuthContext } from '../hooks/useAuth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('eco_token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function restoreSession() {
      const storedToken = localStorage.getItem('eco_token')
      if (!storedToken) {
        setUser(null)
        setToken(null)
        setLoading(false)
        return
      }

      try {
        const response = await api.get('/user', { signal: controller.signal })
        setUser(response.data)
        setToken(storedToken)
      } catch (error) {
        if (error.name !== 'AbortError') {
          localStorage.removeItem('eco_token')
          setUser(null)
          setToken(null)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    restoreSession()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    function clearSession() {
      setUser(null)
      setToken(null)
      setLoading(false)
    }

    window.addEventListener('eco:unauthorized', clearSession)
    return () => window.removeEventListener('eco:unauthorized', clearSession)
  }, [])

  async function login(credentials) {
    const response = await api.post('/login', credentials)
    localStorage.setItem('eco_token', response.token)
    setToken(response.token)
    setUser(response.data)
    return response
  }

  async function register(details) {
    const response = await api.post('/register', details)
    localStorage.setItem('eco_token', response.token)
    setToken(response.token)
    setUser(response.data)
    return response
  }

  async function logout() {
    try {
      await api.post('/logout')
    } finally {
      localStorage.removeItem('eco_token')
      setToken(null)
      setUser(null)
    }
  }

  const value = useMemo(
    () => ({ user, token, loading, login, register, logout }),
    [user, token, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
