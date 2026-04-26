import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, Target, CheckSquare, BarChart2, User, LogOut, Droplets, Weight, Wallet } from 'lucide-react'
import { useAuthStore } from '../../stores/authStore'
const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Home' },
  { to: '/goals',     icon: Target,          label: 'Goals' },
  { to: '/tasks',     icon: CheckSquare,     label: 'Tasks' },
  { to: '/water',     icon: Droplets,        label: 'Water' },
  { to: '/weight',    icon: Weight,          label: 'Weight' },
  { to: '/finance',   icon: Wallet,          label: 'Finance' },
  { to: '/stats',     icon: BarChart2,       label: 'Stats' },
  { to: '/profile',   icon: User,            label: 'Profile' },
]

export default function Sidebar() {
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside style={{
      width: '220px',
      minHeight: '100dvh',
      background: 'var(--color-surface)',
      borderRight: '1px solid var(--color-border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem 1rem',
      position: 'fixed',
      top: 0, left: 0,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem', padding: '0 0.5rem' }}>
        <div style={{
          width: 36, height: 36,
          background: 'var(--color-primary)',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.1rem',
        }}>⚡</div>
        <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-text)' }}>Life Bud</span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.65rem 0.75rem',
              borderRadius: '10px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: isActive ? 600 : 400,
              color: isActive ? '#fff' : 'var(--color-text-muted)',
              background: isActive ? 'var(--color-primary)' : 'transparent',
              transition: 'all 0.18s ease',
            })}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        style={{
          display: 'flex', alignItems: 'center', gap: '0.75rem',
          padding: '0.65rem 0.75rem',
          borderRadius: '10px',
          border: 'none',
          background: 'transparent',
          color: 'var(--color-text-muted)',
          fontSize: '0.9rem',
          cursor: 'pointer',
          width: '100%',
          transition: 'all 0.18s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; e.currentTarget.style.color = '#f87171' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-muted)' }}
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  )
}