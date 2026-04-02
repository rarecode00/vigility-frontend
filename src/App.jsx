import { useState, useEffect } from 'react'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'

export default function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem('vg_user')
    const token  = localStorage.getItem('vg_token')
    if (stored && token) setUser(JSON.parse(stored))
  }, [])

  function handleLogin(userData, token) {
    localStorage.setItem('vg_token', token)
    localStorage.setItem('vg_user', JSON.stringify(userData))
    setUser(userData)
  }

  function handleLogout() {
    localStorage.removeItem('vg_token')
    localStorage.removeItem('vg_user')
    setUser(null)
  }

  return user
    ? <Dashboard user={user} onLogout={handleLogout} />
    : <LoginPage onLogin={handleLogin} />
}
