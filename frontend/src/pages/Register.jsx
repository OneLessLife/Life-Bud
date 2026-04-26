import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuthStore } from '../stores/authStore'

export default function Register() {
  const [form, setForm]       = useState({ username: '', email: '', password: '', confirm: '' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)
  const register = useAuthStore((s) => s.register)
  const login    = useAuthStore((s) => s.login)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('Passwords do not match')
    if (form.password.length < 6) return setError('Password must be at least 6 characters')
    setLoading(true)
    try {
      await register(form.username, form.email, form.password)
      await login(form.username, form.password)
      navigate('/dashboard')
    } catch (err) {
      const data = err?.response?.data
      const msg  = data?.username?.[0] || data?.email?.[0] || data?.password?.[0] || 'Registration failed'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { key: 'username',  label: 'Username',         type: 'text',     placeholder: 'your_username' },
    { key: 'email',     label: 'Email',             type: 'email',    placeholder: 'you@email.com' },
    { key: 'password',  label: 'Password',          type: 'password', placeholder: '••••••••' },
    { key: 'confirm',   label: 'Confirm Password',  type: 'password', placeholder: '••••••••' },
  ]

  return (
    <div style={pageStyle}>
      <div style={{
        position: 'fixed', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={cardStyle}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={logoStyle}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L13.5 8.5L20 7L15.5 12L20 17L13.5 15.5L12 22L10.5 15.5L4 17L8.5 12L4 7L10.5 8.5L12 2Z"
                fill="var(--color-primary)" opacity="0.9"/>
            </svg>
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '1rem' }}>Create account</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Start your journey
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {fields.map(f => (
            <div key={f.key}>
              <label style={labelStyle}>{f.label}</label>
              <input
                type={f.type} placeholder={f.placeholder} required
                value={form[f.key]}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                style={inputStyle}
              />
            </div>
          ))}

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
              style={{ color: 'var(--color-error)', fontSize: '0.85rem', textAlign: 'center' }}
            >
              {error}
            </motion.p>
          )}

          <motion.button
            type="submit" disabled={loading}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            style={{ ...btnPrimary, opacity: loading ? 0.7 : 1, marginTop: '0.5rem' }}
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </motion.button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>
            Log in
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
const cardStyle = {
  width: '100%', maxWidth: 420,
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-xl)', padding: '2.5rem',
}
const logoStyle = {
  width: 56, height: 56, borderRadius: 16,
  background: 'rgba(124,58,237,0.15)',
  border: '1px solid rgba(124,58,237,0.3)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  margin: '0 auto',
}
const labelStyle = {
  display: 'block', fontSize: '0.85rem',
  fontWeight: 500, color: 'var(--color-text-muted)',
  marginBottom: '0.5rem',
}
const inputStyle = {
  width: '100%', padding: '0.75rem 1rem',
  background: 'var(--color-surface-2)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  color: 'var(--color-text)', fontSize: '0.95rem',
  outline: 'none',
}
const btnPrimary = {
  width: '100%', padding: '0.85rem',
  background: 'var(--color-primary)',
  color: '#fff', fontWeight: 600, fontSize: '1rem',
  border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer',
}