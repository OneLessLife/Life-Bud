import { motion, AnimatePresence } from 'framer-motion'
import { Droplets, Plus, Minus } from 'lucide-react'
import PageWrapper from '../components/layout/PageWrapper'
import { useWater, useUpdateWater } from '../hooks/useWater'

// SVG Body που γεμίζει με νερό
function BodyFill({ percentage }) {
  const fillHeight = 200 - (200 * percentage / 100)

  return (
    <svg width="120" height="220" viewBox="0 0 120 220" style={{ overflow: 'visible' }}>
      <defs>
        <clipPath id="bodyClip">
          {/* Head */}
          <circle cx="60" cy="22" r="18" />
          {/* Neck */}
          <rect x="53" y="38" width="14" height="10" />
          {/* Body/torso */}
          <path d="M25 48 Q20 55 22 80 L25 130 Q26 145 35 148 L35 190 Q35 198 42 198 L50 198 Q57 198 57 190 L57 155 L63 155 L63 190 Q63 198 70 198 L78 198 Q85 198 85 190 L85 148 Q94 145 95 130 L98 80 Q100 55 95 48 Z" />
        </clipPath>

        {/* Wave animation */}
        <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#1d4ed8" stopOpacity="1"/>
        </linearGradient>
      </defs>

      {/* Body outline (always visible) */}
      {/* Head outline */}
      <circle cx="60" cy="22" r="18" fill="none" stroke="rgba(59,130,246,0.3)" strokeWidth="2"/>
      {/* Body outline */}
      <path d="M25 48 Q20 55 22 80 L25 130 Q26 145 35 148 L35 190 Q35 198 42 198 L50 198 Q57 198 57 190 L57 155 L63 155 L63 190 Q63 198 70 198 L78 198 Q85 198 85 190 L85 148 Q94 145 95 130 L98 80 Q100 55 95 48 Z"
        fill="rgba(59,130,246,0.05)" stroke="rgba(59,130,246,0.3)" strokeWidth="2"/>

      {/* Water fill — clipped to body shape */}
      <g clipPath="url(#bodyClip)">
        {/* Fill rectangle */}
        <motion.rect
          x="0" y="0" width="120" height="220"
          fill="url(#waterGrad)"
          initial={{ y: 220 }}
          animate={{ y: fillHeight }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Wave on top of fill */}
        <motion.path
          fill="rgba(147,197,253,0.5)"
          initial={{ y: 220 }}
          animate={{ y: fillHeight }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          d="M0 8 Q15 0 30 8 Q45 16 60 8 Q75 0 90 8 Q105 16 120 8 L120 0 L0 0 Z"
        />
      </g>

      {/* Face (eyes + smile) — always on top */}
      {percentage >= 100 && (
        <>
          <circle cx="54" cy="20" r="2.5" fill="#1d4ed8"/>
          <circle cx="66" cy="20" r="2.5" fill="#1d4ed8"/>
          <path d="M53 27 Q60 33 67 27" fill="none" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round"/>
        </>
      )}
      {percentage >= 50 && percentage < 100 && (
        <>
          <circle cx="54" cy="20" r="2.5" fill="#3b82f6"/>
          <circle cx="66" cy="20" r="2.5" fill="#3b82f6"/>
          <path d="M54 27 Q60 30 66 27" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
        </>
      )}
      {percentage < 50 && (
        <>
          <circle cx="54" cy="20" r="2.5" fill="rgba(59,130,246,0.4)"/>
          <circle cx="66" cy="20" r="2.5" fill="rgba(59,130,246,0.4)"/>
          <path d="M54 28 Q60 25 66 28" fill="none" stroke="rgba(59,130,246,0.4)" strokeWidth="2" strokeLinecap="round"/>
        </>
      )}
    </svg>
  )
}

export default function Water() {
  const { data: water, isLoading } = useWater()
  const updateWater = useUpdateWater()

  const glasses = water?.glasses ?? 0
  const goal = water?.goal ?? 8
  const percentage = Math.round((glasses / goal) * 100)

  const adjust = (delta) => {
    updateWater.mutate(glasses + delta)
  }

  const getMessage = () => {
    if (percentage >= 100) return "🎉 Fully hydrated! Amazing!"
    if (percentage >= 75) return "💪 Almost there, keep going!"
    if (percentage >= 50) return "👍 Halfway done, great work!"
    if (percentage >= 25) return "😐 Getting started, drink more!"
    return "😴 Very dehydrated, drink water!"
  }

  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-text)' }}>Water Tracker 💧</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Daily goal: {goal} glasses
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>

        {/* Body Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: '20px', padding: '2rem',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: '1.5rem',
          }}
        >
          <BodyFill percentage={percentage} />

          <div style={{ textAlign: 'center' }}>
            <AnimatePresence mode="wait">
              <motion.p
                key={percentage}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                style={{ fontSize: '2rem', fontWeight: 700, color: '#3b82f6' }}
              >
                {percentage}%
              </motion.p>
            </AnimatePresence>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
              {getMessage()}
            </p>
          </div>
        </motion.div>

        {/* Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

          {/* Counter */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: '16px', padding: '1.5rem',
              textAlign: 'center', flex: 1,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: '1.25rem',
            }}
          >
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Today</p>
            <AnimatePresence mode="wait">
              <motion.p
                key={glasses}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                style={{ fontSize: '3.5rem', fontWeight: 700, color: '#3b82f6', lineHeight: 1 }}
              >
                {glasses}
              </motion.p>
            </AnimatePresence>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>of {goal} glasses</p>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button onClick={() => adjust(-1)} disabled={glasses === 0} style={circleBtn(glasses === 0, false)}>
                <Minus size={20} />
              </button>
              <Droplets size={24} color="#3b82f6" />
              <button onClick={() => adjust(1)} disabled={glasses >= goal} style={circleBtn(false, glasses < goal)}>
                <Plus size={20} />
              </button>
            </div>
          </motion.div>

          {/* Daily Goal status */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              background: glasses >= goal ? 'rgba(34,197,94,0.1)' : 'var(--color-surface)',
              border: `1px solid ${glasses >= goal ? 'rgba(34,197,94,0.3)' : 'var(--color-border)'}`,
              borderRadius: '16px', padding: '1.25rem',
            }}
          >
            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text)', marginBottom: '0.75rem' }}>
              Daily Goal
            </p>
            <div style={{ height: 6, background: 'var(--color-border)', borderRadius: '99px', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(percentage, 100)}%` }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  height: '100%',
                  background: glasses >= goal ? '#22c55e' : '#3b82f6',
                  borderRadius: '99px',
                }}
              />
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
              {glasses >= goal ? '✅ Goal achieved today!' : `${goal - glasses} more glasses to go`}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Glasses Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px', padding: '1.5rem',
        }}
      >
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
          Tap a glass to set progress
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {Array.from({ length: goal }).map((_, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => updateWater.mutate(i + 1)}
              style={{
                width: 44, height: 52,
                borderRadius: '6px 6px 10px 10px',
                border: `2px solid ${i < glasses ? '#3b82f6' : 'var(--color-border)'}`,
                background: i < glasses ? 'rgba(59,130,246,0.2)' : 'transparent',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative', overflow: 'hidden',
                display: 'flex', alignItems: 'flex-end',
              }}
            >
              {i < glasses && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: '100%' }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  style={{
                    width: '100%',
                    background: 'rgba(59,130,246,0.35)',
                    borderRadius: '0 0 8px 8px',
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </PageWrapper>
  )
}

const circleBtn = (disabled, active) => ({
  width: 44, height: 44, borderRadius: '50%',
  border: active ? 'none' : '1px solid var(--color-border)',
  background: active ? '#3b82f6' : 'var(--color-surface-2)',
  color: disabled ? 'var(--color-text-faint)' : '#fff',
  cursor: disabled ? 'not-allowed' : 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  opacity: disabled ? 0.5 : 1,
})