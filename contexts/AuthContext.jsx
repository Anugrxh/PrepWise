import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('prepwise_user')
    if (savedUser) setUser(JSON.parse(savedUser))
    setLoading(false)
  }, [])

  // --- Login ---
  const login = async (email, password) => {
    try {
      setLoading(true)
      const res = await axios.post('http://127.0.0.1:8000/api/token/login', {
        email,
        password,
      })

      const { refresh, access } = res.data

      const userData = {
        email,
        name: email.split('@')[0],
        access,
        refresh,
        avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=3b82f6&color=fff`,
      }

      setUser(userData)
      localStorage.setItem('prepwise_user', JSON.stringify(userData))
      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || error.message,
      }
    } finally {
      setLoading(false)
    }
  }

  // --- Signup ---
  const signup = async (name, email, password) => {
    try {
      setLoading(true)
      await axios.post('http://127.0.0.1:8000/api/auth/register/', {
        name,
        email,
        password,
        password2: password,
      })
      return { success: true }
    } catch (error) {
      const errMsg =
        error.response?.data?.email?.[0] ||
        error.response?.data?.password?.[0] ||
        error.response?.data?.detail ||
        error.message
      return { success: false, error: errMsg }
    } finally {
      setLoading(false)
    }
  }

  // --- Logout (invalidate refresh token) ---
  const logout = async () => {
    try {
      if (user?.refresh) {
        await axios.post(
          'http://127.0.0.1:8000/api/auth/logout/',
          { refresh: user.refresh },
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: user?.access ? `Bearer ${user.access}` : '',
            },
          }
        )
      }
    } catch (err) {
      console.error('Logout failed:', err.response?.data || err.message)
    } finally {
      setUser(null)
      localStorage.removeItem('prepwise_user')
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
