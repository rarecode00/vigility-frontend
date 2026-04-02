import { useState } from 'react'
import { api } from '../utils/api'
import './LoginPage.css'

export default function LoginPage({ onLogin }) {
  const [mode, setMode]     = useState('login')   // 'login' | 'register'
  const [form, setForm]     = useState({ username: '', password: '', age: '', gender: 'Male' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  function update(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const payload = mode === 'register'
        ? { ...form, age: parseInt(form.age, 10) }
        : { username: form.username, password: form.password }

      const { token, user } = await api[mode](payload)
      onLogin(user, token)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-bg">
      <div className="login-grid-overlay" />
      <div className="login-card fade-up">
        <div className="login-logo">
          <span className="login-logo-mark">V</span>
          <span className="login-logo-text">igility</span>
        </div>
        <p className="login-sub">Product Analytics Dashboard</p>

        <div className="login-tabs">
          {['login', 'register'].map(m => (
            <button
              key={m}
              className={`login-tab ${mode === m ? 'active' : ''}`}
              onClick={() => { setMode(m); setError('') }}
            >
              {m === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="login-form">
          <div className="field">
            <label>Username</label>
            <input name="username" value={form.username} onChange={update} placeholder="e.g. alice" required autoFocus />
          </div>
          <div className="field">
            <label>Password</label>
            <input name="password" type="password" value={form.password} onChange={update} placeholder="••••••••" required />
          </div>

          {mode === 'register' && (
            <>
              <div className="field-row">
                <div className="field">
                  <label>Age</label>
                  <input name="age" type="number" min="1" max="120" value={form.age} onChange={update} placeholder="25" required />
                </div>
                <div className="field">
                  <label>Gender</label>
                  <select name="gender" value={form.gender} onChange={update}>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="btn btn-primary login-submit" disabled={loading}>
            {loading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="login-hint">
          Demo: <code>alice</code> / <code>password123</code>
        </p>
      </div>
    </div>
  )
}
