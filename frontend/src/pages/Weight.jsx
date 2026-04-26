import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { Scale, TrendingDown, TrendingUp, Minus, Plus } from 'lucide-react'
import PageWrapper from '../components/layout/PageWrapper'
import { useWeight, useAddWeight } from '../hooks/useWeight'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--color-surface-2)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '0.75rem 1rem', fontSize: '0.85rem' }}>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.2rem' }}>{label}</p>
      <p style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{payload[0].value} kg</p>
    </div>
  )
}

export default function Weight() {
  const { data: logs = [], isLoading } = useWeight()
  const addWeight = useAddWeight()
  const [weight, setWeight] = useState('')
  const [note, setNote]     = useState('')

  const sorted  = [...logs].sort((a, b) => new Date(a.date) - new Date(b.date))
  const current = sorted[sorted.length - 1]?.weight
  const prev    = sorted[sorted.length - 2]?.weight
  const diff    = current && prev ? (current - prev).toFixed(1) : null
  const goal    = logs[0]?.goal_weight

  const chartData = sorted.slice(-30).map(l => ({
    date: new Date(l.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
    weight: parseFloat(l.weight),
  }))

  const bmi = logs[0]?.height_cm
    ? (current / Math.pow(logs[0].height_cm / 100, 2)).toFixed(1)
    : null

  const bmiLabel = bmi
    ? bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese'
    : null

  const handleLog = async (e) => {
    e.preventDefault()
    if (!weight) return
    await addWeight.mutateAsync({ weight: parseFloat(weight), note, date: new Date().toISOString().split('T')[0] })
    setWeight('')
    setNote('')
  }

  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-text)' }}>Weight Tracker ⚖️</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>Track your progress over time</p>
      </motion.div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Current', value: current ? `${current} kg` : '—', icon: <Scale size={18} color="var(--color-primary)" /> },
          { label: 'Change',  value: diff ? `${diff > 0 ? '+' : ''}${diff} kg` : '—',
            icon: diff > 0 ? <TrendingUp size={18} color="#ef4444" /> : <TrendingDown size={18} color="#22c55e" />,
            color: diff > 0 ? '#ef4444' : '#22c55e' },
          { label: 'BMI',    value: bmi ?? '—', sub: bmiLabel, icon: <Scale size={18} color="#f97316" /> },
          { label: 'Entries', value: logs.length, icon: <Scale size={18} color="#06b6d4" /> },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '14px', padding: '1.25rem' }}>
            <div style={{ marginBottom: '0.5rem' }}>{s.icon}</div>
            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: s.color ?? 'var(--color-text)' }}>{s.value}</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>{s.label}</p>
            {s.sub && <p style={{ fontSize: '0.7rem', color: 'var(--color-text-faint)' }}>{s.sub}</p>}
          </motion.div>
        ))}
      </div>

      {/* Chart + Log Form */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1rem' }}>

        {/* Chart */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}>
          <p style={{ fontWeight: 600, color: 'var(--color-text)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
            Last 30 days
          </p>
          {chartData.length < 2 ? (
            <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
              Log at least 2 entries to see your chart
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="wGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="var(--color-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={['dataMin - 1', 'dataMax + 1']} tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                {goal && <ReferenceLine y={goal} stroke="#22c55e" strokeDasharray="4 4" label={{ value: 'Goal', fill: '#22c55e', fontSize: 11 }} />}
                <Area type="monotone" dataKey="weight" stroke="var(--color-primary)" strokeWidth={2.5} fill="url(#wGrad)" dot={{ fill: 'var(--color-primary)', r: 3 }} activeDot={{ r: 5 }} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        {/* Log Form */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}>
          <p style={{ fontWeight: 600, color: 'var(--color-text)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>Log Today</p>
          <form onSubmit={handleLog} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={labelStyle}>Weight (kg)</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button type="button" onClick={() => setWeight(w => w ? (parseFloat(w) - 0.1).toFixed(1) : '')} style={circleBtn}>
                  <Minus size={14} />
                </button>
                <input type="number" step="0.1" placeholder="75.5" value={weight}
                  onChange={e => setWeight(e.target.value)} style={{ ...inputStyle, textAlign: 'center' }} />
                <button type="button" onClick={() => setWeight(w => w ? (parseFloat(w) + 0.1).toFixed(1) : '')} style={circleBtn}>
                  <Plus size={14} />
                </button>
              </div>
            </div>
            <div>
              <label style={labelStyle}>Note (optional)</label>
              <input placeholder="After workout..." value={note} onChange={e => setNote(e.target.value)} style={inputStyle} />
            </div>
            <button type="submit" disabled={!weight || addWeight.isPending}
              style={{ ...btnPrimary, opacity: !weight ? 0.5 : 1 }}>
              {addWeight.isPending ? 'Logging...' : 'Log Weight'}
            </button>
          </form>
        </motion.div>
      </div>

      {/* History */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}>
        <p style={{ fontWeight: 600, color: 'var(--color-text)', marginBottom: '1rem', fontSize: '0.9rem' }}>History</p>
        {logs.length === 0 ? (
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>No entries yet</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[...logs].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 10).map((log, i) => {
              const prev = [...logs].sort((a,b) => new Date(b.date) - new Date(a.date))[i + 1]
              const d = prev ? (parseFloat(log.weight) - parseFloat(prev.weight)).toFixed(1) : null
              return (
                <div key={log.id ?? i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem', background: 'var(--color-surface-2)', borderRadius: '10px', border: '1px solid var(--color-border)' }}>
                  <div>
                    <p style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '0.9rem' }}>{log.weight} kg</p>
                    {log.note && <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{log.note}</p>}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{new Date(log.date).toLocaleDateString()}</p>
                    {d && <p style={{ fontSize: '0.75rem', color: d > 0 ? '#ef4444' : '#22c55e' }}>{d > 0 ? '+' : ''}{d} kg</p>}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </motion.div>
    </PageWrapper>
  )
}

const inputStyle  = { width: '100%', background: 'var(--color-surface-2)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '0.75rem 1rem', color: 'var(--color-text)', fontSize: '0.9rem', outline: 'none' }
const labelStyle  = { display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--color-text-muted)', marginBottom: '0.4rem' }
const btnPrimary  = { background: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: '10px', padding: '0.75rem', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', width: '100%' }
const circleBtn   = { width: 32, height: 32, borderRadius: '50%', border: '1px solid var(--color-border)', background: 'var(--color-surface-2)', color: 'var(--color-text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }