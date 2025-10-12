import { createContext, useContext, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [user, setUser] = useState(() => {
    const stored = sessionStorage.getItem('auth:user')
    return stored ? JSON.parse(stored) : null
  })

  const login = (role, email) => {
    const newUser = { role, email }
    setUser(newUser)
    sessionStorage.setItem('auth:user', JSON.stringify(newUser))
    if (role === 'customer') navigate('/customer/visas')
    if (role === 'recruiter') navigate('/recruiter/dashboard')
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem('auth:user')
    navigate('/')
  }

  const value = useMemo(() => ({ user, login, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
