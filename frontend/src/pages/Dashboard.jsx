import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import PageWrapper from '../components/layout/PageWrapper'
import { useAuthStore } from '../stores/authStore'
import { useStats } from '../hooks/useStats'
import { useWater, useUpdateWater } from '../hooks/useWater'
import { useGoals, useUpdateGoal } from '../hooks/useGoals'

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  }),
}

const greeting = () => {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function Dashboard() {
  const navigate    = useNavigate()
  const logout      = useAuthStore((s) => s.logout)
  const { data: stats }  = useStats()
  const { data: water }  = useWater()
  const { data: goals = [] } = useGoals()
  const updateWater = useUpdateWater()
  const updateGoal  = useUpdateGoal()

  const glasses    = water?.glasses ?? 0
  const waterGoal  = water?.goal ?? 8
  const waterPct   = Math.round((glasses / waterGoal) * 100)
  const completed  = goals.filter(g => g.completed).length
  const totalGoals = goals.length
  const avgProgress = totalGoals > 0
    ? Math.round(goals.reduce((s, g) => s + (g.completed ? 100 : (g.progress ?? 0)), 0) / totalGoals)
    : 0

  const statCards = [
    { label: 'Goals',   value: `${completed}/${totalGoals}`, icon: '🎯' },
    { label: 'Water',   value: `${glasses}/${waterGoal}`,    icon: '💧' },
    { label: 'Progress',value: `${avgProgress}%`,            icon: '📈' },
    { label: 'Weight',  value: stats?.weight?.current ? `${stats.weight.current} kg` : '—', icon: '⚖️' },
  ]

  return (
    <PageWrapper>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}
      >
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-text)' }}>
            {greeting()}! 👋
          </h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
            {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
        <button onClick={() => { logout(); navigate('/login') }} style={btnGhost}>Log out</button>
      </motion.div>

      {/* Progress Banner */}
      <motion.div
        custom={0} variants={cardVariants} initial="hidden" animate="visible"
        style={{
          background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
          borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}
      >
        <div>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.5rem' }}>Today's Progress</p>
          <p style={{ fontSize: '1rem', color: '#fff', fontWeight: 500 }}>
            {avgProgress >= 80 ? '🔥 Crushing it today!' : avgProgress >= 50 ? '💪 Keep going!' : '🌱 Let\'s get started!'}
          </p>
        </div>
        <div style={{ position: 'relative', width: 70, height: 70 }}>
          <svg width="70" height="70" viewBox="0 0 70 70">
            <circle cx="35" cy="35" r="28" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="6"/>
            <circle cx="35" cy="35" r="28" fill="none" stroke="#fff" strokeWidth="6"
              strokeDasharray="175.9"
              strokeDashoffset={175.9 - (175.9 * avgProgress / 100)}
              strokeLinecap="round" transform="rotate(-90 35 35)"/>
          </svg>
          <span style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            color: '#fff', fontWeight: 700, fontSize: '0.95rem',
          }}>{avgProgress}%</span>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {statCards.map((s, i) => (
          <motion.div
            key={s.label} custom={i + 1} variants={cardVariants} initial="hidden" animate="visible"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '14px', padding: '1.25rem' }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{s.icon}</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-text)' }}>{s.value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Water Quick + Goals */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem' }}>

        {/* Water Quick Control */}
        <motion.div custom={5} variants={cardVariants} initial="hidden" animate="visible"
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}
        >
          <h2 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-text)', marginBottom: '1rem' }}>💧 Water</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
            {Array.from({ length: waterGoal }).map((_, i) => (
              <div key={i} style={{
                width: 26, height: 26, borderRadius: '6px',
                background: i < glasses ? '#3b82f6' : 'var(--color-surface-offset)',
                transition: 'background 0.2s',
              }} />
            ))}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>{waterPct}% of daily goal</p>
          <button
            onClick={() => updateWater.mutate(glasses + 1)}
            disabled={glasses >= waterGoal}
            style={{ ...btnPrimary, width: '100%', opacity: glasses >= waterGoal ? 0.5 : 1 }}
          >
            + Glass
          </button>
        </motion.div>

        {/* Recent Goals */}
        <motion.div custom={6} variants={cardVariants} initial="hidden" animate="visible"
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}
        >
          <h2 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-text)', marginBottom: '1rem' }}>🎯 Recent Goals</h2>
          {goals.length === 0 ? (
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>No goals yet — add one!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {goals.slice(0, 5).map(goal => (
                <div key={goal.id} onClick={() => updateGoal.mutate({ id: goal.id, completed: !goal.completed })}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '0.65rem', borderRadius: '10px',
                    background: 'var(--color-surface-2)', cursor: 'pointer',
                    border: '1px solid var(--color-border)',
                    opacity: goal.completed ? 0.6 : 1, transition: 'opacity 0.2s',
                  }}
                >
                  <div style={{
                    width: 18, height: 18, borderRadius: 4, flexShrink: 0,
                    background: goal.completed ? '#22c55e' : 'transparent',
                    border: `2px solid ${goal.completed ? '#22c55e' : 'var(--color-border)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {goal.completed && <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5L4 7L8 3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>}
                  </div>
                  <span style={{ fontSize: '0.875rem', color: 'var(--color-text)', textDecoration: goal.completed ? 'line-through' : 'none', flex: 1 }}>
                    {goal.title}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </PageWrapper>
  )
}

const btnGhost = {
  padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)',
  border: '1px solid var(--color-border)', background: 'transparent',
  color: 'var(--color-text-muted)', fontSize: '0.875rem', cursor: 'pointer',
}
const btnPrimary = {
  padding: '0.65rem 1rem', background: '#3b82f6',
  color: '#fff', border: 'none', borderRadius: '10px',
  fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer',
}