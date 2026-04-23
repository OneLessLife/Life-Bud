import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, CheckCircle, Circle, Target } from 'lucide-react'
import PageWrapper from '../components/layout/PageWrapper'
import { useGoals, useCreateGoal, useDeleteGoal, useUpdateGoal } from '../hooks/useGoals'

const CATEGORIES = ['Fitness', 'Finance', 'Reading', 'Health', 'Work', 'Other']

export default function Goals() {
  const { data: goals = [], isLoading } = useGoals()
  const createGoal = useCreateGoal()
  const deleteGoal = useDeleteGoal()
  const updateGoal = useUpdateGoal()

  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', due_date: '' })

  const handleCreate = async (e) => {
    e.preventDefault()
    await createGoal.mutateAsync(form)
    setForm({ title: '', description: '', due_date: '' })
    setShowForm(false)
  }

  const toggleComplete = (goal) => {
    updateGoal.mutate({ id: goal.id, completed: !goal.completed })
  }

  return (
    <PageWrapper>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-text)' }}>Goals</h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '0.25rem', fontSize: '0.9rem' }}>
            {goals.filter(g => g.completed).length}/{goals.length} completed
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            background: 'var(--color-primary)',
            color: '#fff', border: 'none',
            borderRadius: '10px', padding: '0.65rem 1.2rem',
            fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer',
          }}
        >
          <Plus size={16} /> New Goal
        </button>
      </div>

      {/* Add Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden', marginBottom: '1.5rem' }}
          >
            <form
              onSubmit={handleCreate}
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-primary)',
                borderRadius: '16px',
                padding: '1.5rem',
                display: 'flex', flexDirection: 'column', gap: '1rem',
              }}
            >
              <h3 style={{ color: 'var(--color-text)', fontWeight: 600 }}>Add New Goal</h3>
              <input
                placeholder="Goal title..."
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                required
                style={inputStyle}
              />
              <input
                placeholder="Description (optional)"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                style={inputStyle}
              />
              <input
                type="date"
                value={form.due_date}
                onChange={e => setForm({ ...form, due_date: e.target.value })}
                style={inputStyle}
              />
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="submit" disabled={createGoal.isPending} style={btnPrimary}>
                  {createGoal.isPending ? 'Saving...' : 'Save Goal'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} style={btnGhost}>
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading */}
      {isLoading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[1,2,3].map(i => (
            <div key={i} style={{
              height: 80, borderRadius: '14px',
              background: 'var(--color-surface)',
              animation: 'pulse 1.5s ease-in-out infinite',
            }} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && goals.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          style={{ textAlign: 'center', padding: '4rem 2rem' }}
        >
          <Target size={48} style={{ color: 'var(--color-text-faint)', margin: '0 auto 1rem' }} />
          <h3 style={{ color: 'var(--color-text)', marginBottom: '0.5rem' }}>No goals yet</h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            Create your first goal to start tracking progress
          </p>
        </motion.div>
      )}

      {/* Goals List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <AnimatePresence>
          {goals.map((goal, i) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              style={{
                background: 'var(--color-surface)',
                border: `1px solid ${goal.completed ? 'rgba(34,197,94,0.3)' : 'var(--color-border)'}`,
                borderRadius: '14px',
                padding: '1.25rem',
                display: 'flex', alignItems: 'center', gap: '1rem',
              }}
            >
              {/* Toggle Complete */}
              <button
                onClick={() => toggleComplete(goal)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0 }}
              >
                {goal.completed
                  ? <CheckCircle size={22} color="#22c55e" />
                  : <Circle size={22} color="var(--color-text-muted)" />
                }
              </button>

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  color: goal.completed ? 'var(--color-text-muted)' : 'var(--color-text)',
                  fontWeight: 500,
                  textDecoration: goal.completed ? 'line-through' : 'none',
                  fontSize: '0.95rem',
                }}>
                  {goal.title}
                </p>
                {goal.description && (
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.2rem' }}>
                    {goal.description}
                  </p>
                )}
                {goal.due_date && (
                  <p style={{ color: 'var(--color-text-faint)', fontSize: '0.75rem', marginTop: '0.2rem' }}>
                    📅 {new Date(goal.due_date).toLocaleDateString()}
                  </p>
                )}
              </div>

              {/* Progress Bar */}
              <div style={{ width: 80, flexShrink: 0 }}>
                <div style={{ height: 4, background: 'var(--color-border)', borderRadius: '99px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${goal.completed ? 100 : goal.progress}%` }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    style={{ height: '100%', background: goal.completed ? '#22c55e' : 'var(--color-primary)', borderRadius: '99px' }}
                  />
                </div>
                <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', marginTop: '0.2rem', textAlign: 'right' }}>
                  {goal.completed ? 100 : goal.progress}%
                </p>
              </div>

              {/* Delete */}
              <button
                onClick={() => deleteGoal.mutate(goal.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0, padding: '0.25rem' }}
                onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}
              >
                <Trash2 size={16} style={{ color: 'inherit', transition: 'color 0.2s' }} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </PageWrapper>
  )
}

const inputStyle = {
  width: '100%', background: 'var(--color-surface-2)',
  border: '1px solid var(--color-border)', borderRadius: '10px',
  padding: '0.75rem 1rem', color: 'var(--color-text)', fontSize: '0.9rem', outline: 'none',
}
const btnPrimary = {
  background: 'var(--color-primary)', color: '#fff', border: 'none',
  borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: 600, cursor: 'pointer',
}
const btnGhost = {
  background: 'transparent', color: 'var(--color-text-muted)',
  border: '1px solid var(--color-border)', borderRadius: '10px',
  padding: '0.65rem 1.25rem', cursor: 'pointer',
}