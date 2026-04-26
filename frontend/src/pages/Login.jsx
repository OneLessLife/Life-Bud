import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuthStore } from '../stores/authStore'

export default function Login() {
  const [form, setForm]       = useState({ username: '', password: '' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)
  const login    = useAuthStore((s) => s.login)
  const navigate = useNavigate()

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form.username, form.password)
      navigate('/dashboard')
    } catch {
      setError('Invalid username or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={pageStyle}>
      <div style={glowStyle} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={cardStyle}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={logoStyle}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L13.5 8.5L20 7L15.5 12L20 17L13.5 15.5L12 22L10.5 15.5L4 17L8.5 12L4 7L10.5 8.5L12 2Z"
                fill="var(--color-primary)" opacity="0.9"
              />
            </svg>
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '1rem' }}>
            Welcome back
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Log in to your account
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label htmlFor="username" style={labelStyle}>Username</label>
            <input
              id="username" name="username" type="text"
              placeholder="your_username" required
              value={form.username} onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="password" style={labelStyle}>Password</label>
            <input
              id="password" name="password" type="password"
              placeholder="••••••••" required
              value={form.password} onChange={handleChange}
              style={inputStyle}
            />
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ color: 'var(--color-error)', fontSize: '0.85rem', textAlign: 'center' }}
            >
              {error}
            </motion.p>
          )}

          <motion.button
            type="submit" disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ ...btnPrimary, opacity: loading ? 0.7 : 1, marginTop: '0.5rem' }}
          >
            {loading ? 'Logging in…' : 'Log In'}
          </motion.button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

const pageStyle = {
  minHeight: '100dvh', display: 'flex',
  alignItems: 'center', justifyContent: 'center',
  padding: '1.5rem', background: 'var(--color-bg)',
}
const glowStyle = {
  position: 'fixed', top: '20%', left: '50%', transform: 'translateX(-50%)',
  width: 600, height: 600, borderRadius: '50%', pointerEvents: 'none',
  background: 'radial-gradient(circle, rgba(124,58,237,0.10) 0%, transparent 70%)',
}
const cardStyle = {
  width: '100%', maxWidth: 420,
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-xl)', padding: '2.5rem',
}
const logoStyle = {
  width: 56, height: 56, borderRadius: 16, margin: '0 auto',
  background: 'rgba(124,58,237,0.12)',
  border: '1px solid rgba(124,58,237,0.25)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
}
const labelStyle = {
  display: 'block', fontSize: '0.85rem',
  fontWeight: 500, color: 'var(--color-text-muted)', marginBottom: '0.5rem',
}
const inputStyle = {
  width: '100%', padding: '0.75rem 1rem',
  background: 'var(--color-surface-2)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  color: 'var(--color-text)', fontSize: '0.95rem',
  outline: 'none', transition: 'border-color 0.2s',
}
const btnPrimary = {
  width: '100%', padding: '0.85rem',
  background: 'var(--color-primary)',
  color: '#fff', fontWeight: 600, fontSize: '1rem',
  border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer',
}