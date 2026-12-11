import { createContext, useContext, useState, useEffect } from 'react'
import { API_BASE_URL } from '../config/api'
const AuthContext = createContext()
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'))
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const login = async (email, password) => {
    const r = await fetch(`${API_BASE_URL}/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({email,password}) })
    const d = await r.json()
    if (!r.ok) throw new Error(d.message || 'Login failed')
    localStorage.setItem('token', d.token); localStorage.setItem('user', JSON.stringify(d.user))
    setToken(d.token); setUser(d.user)
  }
  const register = async (name, email, password) => {
    const r = await fetch(`${API_BASE_URL}/register`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name,email,password}) })
    const d = await r.json()
    if (!r.ok) throw new Error(d.message || 'Register failed')
    localStorage.setItem('token', d.token); localStorage.setItem('user', JSON.stringify(d.user))
    setToken(d.token); setUser(d.user)
  }
  const logout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); setToken(null); setUser(null) }
  return <AuthContext.Provider value={{ user, token, login, register, logout }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
