import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Target, BarChart2, User, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Home'  },
  { to: '/goals',     icon: Target,          label: 'Goals' },
  { to: '/stats',     icon: BarChart2,       label: 'Stats' },
  { to: '/profile',   icon: User,            label: 'Profile' },
]

const quickItems = [
  { to: '/tasks',   label: '✅ Tasks'   },
  { to: '/water',   label: '💧 Water'   },
  { to: '/weight',  label: '⚖️ Weight'  },
  { to: '/finance', label: '💰 Finance' },
]

export default function BottomNav() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <>
      {/* Quick menu backdrop */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 90, backdropFilter: 'blur(4px)' }}
        />
      )}

      {/* Quick items */}
      <div style={{ position: 'fixed', bottom: 'calc(var(--bottom-nav-h) + 1rem)', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 480, padding: '0 1.25rem', zIndex: 95, pointerEvents: open ? 'all' : 'none' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
          {quickItems.map((item, i) => (
            <motion.button
              key={item.to}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={open ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.8 }}
              transition={{ delay: open ? i * 0.05 : (quickItems.length - i) * 0.03, duration: 0.25, ease: [0.16,1,0.3,1] }}
              onClick={() => { setOpen(false); navigate(item.to) }}
              style={{
                background: 'var(--color-surface-2)', border: '1px solid var(--color-border-bright)',
                borderRadius: '99px', padding: '0.6rem 1.5rem',
                color: 'var(--color-text)', fontSize: '0.9rem', fontWeight: 500,
                backdropFilter: 'blur(12px)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
              }}
            >{item.label}</motion.button>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <nav style={{
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 480,
        height: 'var(--bottom-nav-h)',
        background: 'rgba(18,18,26,0.9)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--color-border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-around',
        padding: '0 0.5rem',
        zIndex: 100,
      }}>
        {navItems.slice(0, 2).map(({ to, icon: Icon, label }) => (
          <NavItem key={to} to={to} Icon={Icon} label={label} />
        ))}

        {/* FAB */}
        <motion.button
          onClick={() => setOpen(!open)}
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25, ease: [0.16,1,0.3,1] }}
          style={{
            width: 52, height: 52, borderRadius: '50%',
            background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 24px rgba(139,92,246,0.5)',
            border: 'none', color: '#fff',
            animation: 'pulse-glow 2s ease-in-out infinite',
          }}
        >
          <Plus size={22} strokeWidth={2.5} />
        </motion.button>

        {navItems.slice(2).map(({ to, icon: Icon, label }) => (
          <NavItem key={to} to={to} Icon={Icon} label={label} />
        ))}
      </nav>
    </>
  )
}

function NavItem({ to, Icon, label }) {
  return (
    <NavLink to={to} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem', textDecoration: 'none', padding: '0.5rem 1rem', minWidth: 60 }}>
      {({ isActive }) => (
        <>
          <motion.div animate={{ scale: isActive ? 1.15 : 1 }} transition={{ duration: 0.2 }}>
            <Icon size={22} color={isActive ? '#8b5cf6' : 'var(--color-text-faint)'} strokeWidth={isActive ? 2.5 : 1.8} />
          </motion.div>
          <span style={{ fontSize: '0.65rem', color: isActive ? '#8b5cf6' : 'var(--color-text-faint)', fontWeight: isActive ? 600 : 400 }}>
            {label}
          </span>
          {isActive && (
            <motion.div layoutId="nav-dot" style={{ width: 4, height: 4, borderRadius: '50%', background: '#8b5cf6', marginTop: '-2px' }} />
          )}
        </>
      )}
    </NavLink>
  )
}