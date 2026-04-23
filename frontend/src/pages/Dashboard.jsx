import { motion } from 'framer-motion'
import PageWrapper from '../components/layout/PageWrapper'
import useAuthStore from '../stores/authStore'

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  })
}

const stats = [
  { label: 'Goals', value: '3/5', icon: '🎯', color: '#7c3aed' },
  { label: 'Tasks', value: '7/12', icon: '✅', color: '#06b6d4' },
  { label: 'Water', value: '6/8', icon: '💧', color: '#3b82f6' },
  { label: 'Calories', value: '1,650', icon: '🔥', color: '#f97316' },
]

export default function Dashboard() {
  const user = useAuthStore((s) => s.user)

  return (
    <PageWrapper>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ marginBottom: '2rem' }}
      >
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-text)' }}>
          Good morning! 👋
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
          Here's your overview for today
        </p>
      </motion.div>

      {/* Today's Progress */}
      <motion.div
        custom={0} variants={cardVariants} initial="hidden" animate="visible"
        style={{
          background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
          borderRadius: '16px',
          padding: '1.5rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.5rem' }}>
            Today's Progress
          </p>
          <p style={{ fontSize: '1rem', color: '#fff', fontWeight: 500 }}>
            Keep going, you're doing great! 💪
          </p>
        </div>
        {/* Progress Circle */}
        <div style={{ position: 'relative', width: 70, height: 70 }}>
          <svg width="70" height="70" viewBox="0 0 70 70">
            <circle cx="35" cy="35" r="28" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="6"/>
            <circle cx="35" cy="35" r="28" fill="none" stroke="#fff" strokeWidth="6"
              strokeDasharray="175.9" strokeDashoffset="43.9"
              strokeLinecap="round" transform="rotate(-90 35 35)"/>
          </svg>
          <span style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            color: '#fff', fontWeight: 700, fontSize: '0.95rem'
          }}>78%</span>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: '1rem',
        marginBottom: '1.5rem',
      }}>
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            custom={i + 1} variants={cardVariants} initial="hidden" animate="visible"
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: '14px',
              padding: '1.25rem',
            }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-text)' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <motion.div
        custom={5} variants={cardVariants} initial="hidden" animate="visible"
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          padding: '1.5rem',
        }}
      >
        <h2 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--color-text)', marginBottom: '1rem' }}>
          Recent Activity
        </h2>
        {[
          { label: 'Morning Workout', time: '7:30 AM', status: 'Completed', color: '#22c55e' },
          { label: 'Drink Water', time: '9:15 AM', status: '6/8 glasses', color: '#3b82f6' },
          { label: 'Read 30 Minutes', time: '10:30 AM', status: 'In Progress', color: '#f97316' },
        ].map((item, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0.75rem 0',
            borderBottom: i < 2 ? '1px solid var(--color-border)' : 'none',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.color }} />
              <span style={{ fontSize: '0.9rem', color: 'var(--color-text)' }}>{item.label}</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{item.time}</div>
              <div style={{ fontSize: '0.75rem', color: item.color }}>{item.status}</div>
            </div>
          </div>
        ))}
      </motion.div>
    </PageWrapper>
  )
}