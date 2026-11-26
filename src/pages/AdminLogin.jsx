import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { isFirebaseReady } from '../lib/firebase'

const soft = [0.22, 1, 0.36, 1]

export default function AdminLogin() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to="/admin" replace />

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(email, password)
      navigate('/admin')
    } catch {
      setError('Wrong email or password.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="login">
      <div className="login__glow" />
      <motion.div
        className="login__card"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: soft }}
      >
        <span className="login__lock">🔒</span>
        <h1>Admin area</h1>
        <p className="muted">Sign in to manage your projects.</p>

        {!isFirebaseReady ? (
          <div className="notice">
            <strong>Firebase isn’t connected yet.</strong>
            <p>
              Copy <code>.env.example</code> to <code>.env</code>, add your Firebase keys and restart the dev server. See
              the README for the full setup.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="form">
            <label className="field">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder=" " autoComplete="username" />
              <span>Email</span>
            </label>
            <label className="field">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder=" "
                autoComplete="current-password"
              />
              <span>Password</span>
            </label>
            {error && <p className="form__error">{error}</p>}
            <button className="btn btn--gold btn--block" disabled={busy}>
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        )}

        <Link to="/" className="login__back">
          ← Back to site
        </Link>
      </motion.div>
    </main>
  )
}
