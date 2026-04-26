import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Save, Activity, Target, Droplets, Scale } from 'lucide-react'
import PageWrapper from '../components/layout/PageWrapper'
import { useProfile, useUpdateProfile } from '../hooks/useProfile'
import { useStats } from '../hooks/useStats'

const FITNESS_GOALS  = ['Lose Weight', 'Gain Muscle', 'Maintain Weight', 'Improve Endurance', 'Stay Healthy']
const ACTIVITY_LEVELS = ['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active', 'Athlete']

export default function Profile() {
  const { data: profile, isLoading } = useProfile()
  const { data: stats }              = useStats()
  const updateProfile                = useUpdateProfile()

  const [form, setForm] = useState({
    display_name: '', bio: '', age: '', gender: '',
    height_cm: '', goal_weight: '', activity_level: 'Moderately Active',
    fitness_goal: 'Stay Healthy', water_goal: 8, daily_calorie_goal: 2000,
  })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (profile) setForm(f => ({ ...f, ...profile }))
  }, [profile])

  const handleSave = async (e) => {
    e.preventDefault()
    await updateProfile.mutateAsync(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const bmi = form.height_cm && stats?.weight?.current
    ? (stats.weight.current / Math.pow(form.height_cm / 100, 2)).toFixed(1)
    : null

  const bmiColor = bmi
    ? bmi < 18.5 ? '#06b6d4' : bmi < 25 ? '#22c55e' : bmi < 30 ? '#f97316' : '#ef4444'
    : null

  const bmiLabel = bmi
    ? bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal weight' : bmi < 30 ? 'Overweight' : 'Obese'
    : null

  if (isLoading) return (
    <PageWrapper>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 640 }}>
        {[1,2,3].map(i => <div key={i} style={{ height: 80, borderRadius: '14px', background: 'var(--color-surface)', animation: 'pulse 1.5s infinite' }} />)}
      </div>
    </PageWrapper>
  )

  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-text)' }}>Profile ⚙️</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>Personalise your Life Bud experience</p>
      </motion.div>

      <form onSubmit={handleSave}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', maxWidth: 800 }}>

          {/* Personal Info */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <User size={16} color="var(--color-primary)" />
              <p style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '0.9rem' }}>Personal Info</p>
            </div>

            {[
              { label: 'Display Name', key: 'display_name', placeholder: 'Your name' },
              { label: 'Age', key: 'age', placeholder: '25', type: 'number' },
            ].map(f => (
              <div key={f.key}>
                <label style={labelStyle}>{f.label}</label>
                <input type={f.type ?? 'text'} placeholder={f.placeholder} value={form[f.key] ?? ''}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} style={inputStyle} />
              </div>
            ))}

            <div>
              <label style={labelStyle}>Gender</label>
              <select value={form.gender ?? ''} onChange={e => setForm(p => ({ ...p, gender: e.target.value }))} style={inputStyle}>
                <option value="">Prefer not to say</option>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Bio</label>
              <textarea placeholder="Tell us about yourself..." value={form.bio ?? ''}
                onChange={e => setForm(p => ({ ...p, bio: e.target.value }))}
                style={{ ...inputStyle, resize: 'vertical', minHeight: 80 }} />
            </div>
          </motion.div>

          {/* Fitness */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <Activity size={16} color="#f97316" />
              <p style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '0.9rem' }}>Fitness</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {[
                { label: 'Height (cm)', key: 'height_cm', placeholder: '175' },
                { label: 'Goal Weight (kg)', key: 'goal_weight', placeholder: '70' },
              ].map(f => (
                <div key={f.key}>
                  <label style={labelStyle}>{f.label}</label>
                  <input type="number" step="0.1" placeholder={f.placeholder} value={form[f.key] ?? ''}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} style={inputStyle} />
                </div>
              ))}
            </div>

            <div>
              <label style={labelStyle}>Fitness Goal</label>
              <select value={form.fitness_goal} onChange={e => setForm(p => ({ ...p, fitness_goal: e.target.value }))} style={inputStyle}>
                {FITNESS_GOALS.map(g => <option key={g}>{g}</option>)}
              </select>
            </div>

            <div>
              <label style={labelStyle}>Activity Level</label>
              <select value={form.activity_level} onChange={e => setForm(p => ({ ...p, activity_level: e.target.value }))} style={inputStyle}>
                {ACTIVITY_LEVELS.map(a => <option key={a}>{a}</option>)}
              </select>
            </div>
          </motion.div>

          {/* Daily Goals */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <Target size={16} color="#22c55e" />
              <p style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '0.9rem' }}>Daily Goals</p>
            </div>

            {[
              { label: 'Water Goal (glasses)', key: 'water_goal', min: 1, max: 20 },
              { label: 'Calorie Goal (kcal)', key: 'daily_calorie_goal', min: 1000, max: 5000 },
            ].map(f => (
              <div key={f.key}>
                <label style={labelStyle}>{f.label}</label>
                <input type="number" min={f.min} max={f.max} value={form[f.key] ?? ''}
                  onChange={e => setForm(p => ({ ...p, [f.key]: parseInt(e.target.value) }))} style={inputStyle} />
              </div>
            ))}
          </motion.div>

          {/* BMI Card */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <Scale size={16} color="#7c3aed" />
              <p style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '0.9rem' }}>Body Stats</p>
            </div>

            {bmi ? (
              <>
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <p style={{ fontSize: '3rem', fontWeight: 700, color: bmiColor }}>{bmi}</p>
                  <p style={{ color: bmiColor, fontWeight: 600, marginTop: '0.25rem' }}>{bmiLabel}</p>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>Body Mass Index</p>
                </div>

                {/* BMI Scale Visual */}
                <div style={{ marginTop: '1rem' }}>
                  <div style={{ height: 8, borderRadius: '99px', overflow: 'hidden', background: 'linear-gradient(to right, #06b6d4, #22c55e, #f97316, #ef4444)', marginBottom: '0.5rem' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--color-text-faint)' }}>
                    <span>Under</span><span>Normal</span><span>Over</span><span>Obese</span>
                  </div>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                <Scale size={32} style={{ margin: '0 auto 0.75rem', opacity: 0.4 }} />
                Enter height & log your weight to see BMI
              </div>
            )}

            {/* Stats Summary */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '1.25rem' }}>
              {[
                { label: 'Current Weight', value: stats?.weight?.current ? `${stats.weight.current} kg` : '—' },
                { label: 'Goal Weight',    value: form.goal_weight ? `${form.goal_weight} kg` : '—' },
                { label: 'Water Goal',     value: `${form.water_goal} glasses` },
                { label: 'Calorie Goal',   value: `${form.daily_calorie_goal} kcal` },
              ].map(s => (
                <div key={s.label} style={{ background: 'var(--color-surface-2)', borderRadius: '10px', padding: '0.75rem', border: '1px solid var(--color-border)' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>{s.label}</p>
                  <p style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '0.9rem', marginTop: '0.2rem' }}>{s.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Save Button */}
        <motion.div style={{ marginTop: '1.5rem', maxWidth: 800 }}>
          <motion.button type="submit" disabled={updateProfile.isPending}
            whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: saved ? '#22c55e' : 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: '12px', padding: '0.85rem 2rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', transition: 'background 0.3s' }}>
            <Save size={18} />
            {updateProfile.isPending ? 'Saving...' : saved ? 'Saved! ✓' : 'Save Changes'}
          </motion.button>
        </motion.div>
      </form>
    </PageWrapper>
  )
}

const inputStyle = { width: '100%', background: 'var(--color-surface-2)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '0.75rem 1rem', color: 'var(--color-text)', fontSize: '0.9rem', outline: 'none' }
const labelStyle = { display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--color-text-muted)', marginBottom: '0.4rem' }