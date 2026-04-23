import { motion } from 'framer-motion'
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import PageWrapper from '../components/layout/PageWrapper'
import { useGoals } from '../hooks/useGoals'

// Mock weekly data — αργότερα θα έρθει από API
const weeklyProgress = [
  { day: 'M', progress: 60 },
  { day: 'T', progress: 45 },
  { day: 'W', progress: 72 },
  { day: 'T', progress: 55 },
  { day: 'F', progress: 80 },
  { day: 'S', progress: 65 },
  { day: 'S', progress: 78 },
]

const weightData = [
  { date: '5/9', weight: 80 },
  { date: '5/10', weight: 79.5 },
  { date: '5/11', weight: 79 },
  { date: '5/12', weight: 78.5 },
  { date: '5/13', weight: 77.8 },
  { date: '5/14', weight: 77.2 },
  { date: '5/15', weight: 76.5 },
]

const COLORS = ['#7c3aed', '#06b6d4', '#22c55e', '#f97316']

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  })
}

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div style={{
        background: 'var(--color-surface-2)',
        border: '1px solid var(--color-border)',
        borderRadius: '10px', padding: '0.75rem 1rem',
        fontSize: '0.85rem', color: 'var(--color-text)',
      }}>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>{label}</p>
        <p style={{ fontWeight: 600, color: '#7c3aed' }}>{payload[0].value}{payload[0].name === 'weight' ? ' kg' : '%'}</p>
      </div>
    )
  }
  return null
}

export default function Stats() {
  const { data: goals = [] } = useGoals()

  const total = goals.length
  const completed = goals.filter(g => g.completed).length
  const inProgress = goals.filter(g => !g.completed && g.progress > 0).length
  const notStarted = goals.filter(g => !g.completed && g.progress === 0).length

  const pieData = [
    { name: 'Completed', value: completed || 1 },
    { name: 'In Progress', value: inProgress || 0 },
    { name: 'Not Started', value: notStarted || 0 },
  ].filter(d => d.value > 0)

  const avgProgress = total > 0
    ? Math.round(goals.reduce((s, g) => s + (g.completed ? 100 : g.progress), 0) / total)
    : 0

  return (
    <PageWrapper>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-text)' }}>Statistics</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Your progress overview
        </p>
      </motion.div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Avg Progress', value: `${avgProgress}%`, color: '#7c3aed' },
          { label: 'Tasks Completed', value: completed, color: '#22c55e' },
          { label: 'Goals Achieved', value: completed, color: '#06b6d4' },
          { label: 'Total Goals', value: total, color: '#f97316' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            custom={i} variants={cardVariants} initial="hidden" animate="visible"
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: '14px', padding: '1.25rem',
            }}
          >
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>{s.label}</p>
            <p style={{ fontSize: '1.8rem', fontWeight: 700, color: s.color }}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>

        {/* Weekly Progress Line Chart */}
        <motion.div
          custom={4} variants={cardVariants} initial="hidden" animate="visible"
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}
        >
          <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text)', marginBottom: '1.25rem' }}>
            This Week
          </p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={weeklyProgress}>
              <defs>
                <linearGradient id="progressGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone" dataKey="progress"
                stroke="#7c3aed" strokeWidth={2.5}
                fill="url(#progressGrad)"
                dot={{ fill: '#7c3aed', r: 3 }}
                activeDot={{ r: 5, fill: '#7c3aed' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Goals Pie Chart */}
        <motion.div
          custom={5} variants={cardVariants} initial="hidden" animate="visible"
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}
        >
          <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text)', marginBottom: '1.25rem' }}>
            Goals Breakdown
          </p>
          {total === 0 ? (
            <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              No goals yet
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75}
                  paddingAngle={3} dataKey="value">
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'var(--color-surface-2)', border: '1px solid var(--color-border)', borderRadius: 10, color: 'var(--color-text)' }} />
              </PieChart>
            </ResponsiveContainer>
          )}
          {/* Legend */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '0.75rem', flexWrap: 'wrap' }}>
            {pieData.map((d, i) => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[i] }} />
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{d.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Weight Chart */}
      <motion.div
        custom={6} variants={cardVariants} initial="hidden" animate="visible"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text)' }}>Weight Tracker</p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['Overview', 'Weight', 'Calories'].map(tab => (
              <button key={tab} style={{
                padding: '0.3rem 0.75rem', borderRadius: '99px', border: 'none',
                background: tab === 'Overview' ? 'var(--color-primary)' : 'transparent',
                color: tab === 'Overview' ? '#fff' : 'var(--color-text-muted)',
                fontSize: '0.75rem', cursor: 'pointer',
              }}>{tab}</button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={weightData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis domain={['dataMin - 1', 'dataMax + 1']} tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone" dataKey="weight" name="weight"
              stroke="#7c3aed" strokeWidth={2.5}
              dot={{ fill: '#7c3aed', r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </PageWrapper>
  )
}