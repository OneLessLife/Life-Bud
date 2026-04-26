import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, CheckCircle, Circle, Clock, AlertCircle } from 'lucide-react'
import PageWrapper from '../components/layout/PageWrapper'
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '../hooks/useTasks'

const PRIORITIES = ['Low', 'Medium', 'High']
const PRIORITY_COLOR = { Low: '#22c55e', Medium: '#f97316', High: '#ef4444' }

const cardV = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] } }),
}

export default function Tasks() {
  const { data: tasks = [], isLoading } = useTasks()
  const createTask = useCreateTask()
  const updateTask = useUpdateTask()
  const deleteTask = useDeleteTask()

  const [showForm, setShowForm]   = useState(false)
  const [filter, setFilter]       = useState('all')
  const [form, setForm]           = useState({ title: '', description: '', priority: 'Medium', due_date: '' })

  const filtered = tasks.filter(t =>
    filter === 'all'       ? true :
    filter === 'active'    ? !t.completed :
    filter === 'completed' ? t.completed : true
  )

  const handleCreate = async (e) => {
  e.preventDefault()
  await createTask.mutateAsync({
    ...form,
    due_date: form.due_date || null, 
  })
  setForm({ title: '', description: '', priority: 'Medium', due_date: '' })
  setShowForm(false)
}

  const isOverdue = (t) => t.due_date && !t.completed && new Date(t.due_date) < new Date()

  return (
    <PageWrapper>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-text)' }}>Tasks</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {tasks.filter(t => !t.completed).length} remaining · {tasks.filter(t => t.completed).length} done
          </p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={btnPrimary}>
          <Plus size={16} /> New Task
        </button>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {['all', 'active', 'completed'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '0.4rem 1rem', borderRadius: '99px', border: 'none', cursor: 'pointer',
            background: filter === f ? 'var(--color-primary)' : 'var(--color-surface)',
            color: filter === f ? '#fff' : 'var(--color-text-muted)',
            fontSize: '0.8rem', fontWeight: 500,
            border: filter === f ? 'none' : '1px solid var(--color-border)',
            textTransform: 'capitalize',
          }}>{f}</button>
        ))}
      </div>

      {/* Create Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden', marginBottom: '1.5rem' }}
          >
            <form onSubmit={handleCreate} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-primary)', borderRadius: '16px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontWeight: 600, color: 'var(--color-text)' }}>New Task</h3>
              <input placeholder="Task title..." required value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })} style={inputStyle} />
              <input placeholder="Description (optional)" value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })} style={inputStyle} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })} style={inputStyle}>
                  {PRIORITIES.map(p => <option key={p}>{p}</option>)}
                </select>
                <input type="date" value={form.due_date}
                  onChange={e => setForm({ ...form, due_date: e.target.value })} style={inputStyle} />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="submit" disabled={createTask.isPending} style={btnPrimary}>
                  {createTask.isPending ? 'Saving...' : 'Save'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} style={btnGhost}>Cancel</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading Skeletons */}
      {isLoading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {[1,2,3,4].map(i => <div key={i} style={{ height: 72, borderRadius: '12px', background: 'var(--color-surface)', animation: 'pulse 1.5s infinite' }} />)}
        </div>
      )}

      {/* Empty */}
      {!isLoading && filtered.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <CheckCircle size={48} style={{ color: 'var(--color-text-faint)', margin: '0 auto 1rem' }} />
          <h3 style={{ color: 'var(--color-text)', marginBottom: '0.5rem' }}>
            {filter === 'completed' ? 'No completed tasks' : 'All clear!'}
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            {filter === 'all' ? 'Add your first task to get started' : `No ${filter} tasks`}
          </p>
        </motion.div>
      )}

      {/* Tasks List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <AnimatePresence>
          {filtered.map((task, i) => (
            <motion.div key={task.id} custom={i} variants={cardV} initial="hidden" animate="visible"
              exit={{ opacity: 0, x: 20, height: 0 }}
              style={{
                background: 'var(--color-surface)',
                border: `1px solid ${task.completed ? 'rgba(34,197,94,0.25)' : isOverdue(task) ? 'rgba(239,68,68,0.25)' : 'var(--color-border)'}`,
                borderRadius: '14px', padding: '1rem 1.25rem',
                display: 'flex', alignItems: 'center', gap: '1rem',
              }}
            >
              <button onClick={() => updateTask.mutate({ id: task.id, completed: !task.completed })}
                style={{ background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0 }}>
                {task.completed
                  ? <CheckCircle size={22} color="#22c55e" />
                  : <Circle size={22} color="var(--color-text-muted)" />}
              </button>

              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontWeight: 500, fontSize: '0.925rem', color: task.completed ? 'var(--color-text-muted)' : 'var(--color-text)', textDecoration: task.completed ? 'line-through' : 'none' }}>
                  {task.title}
                </p>
                {task.description && <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.15rem' }}>{task.description}</p>}
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.4rem', alignItems: 'center' }}>
                  {task.priority && (
                    <span style={{ fontSize: '0.7rem', fontWeight: 600, padding: '0.15rem 0.5rem', borderRadius: '99px', background: `${PRIORITY_COLOR[task.priority]}20`, color: PRIORITY_COLOR[task.priority] }}>
                      {task.priority}
                    </span>
                  )}
                  {task.due_date && (
                    <span style={{ fontSize: '0.75rem', color: isOverdue(task) ? '#ef4444' : 'var(--color-text-faint)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      {isOverdue(task) ? <AlertCircle size={12} /> : <Clock size={12} />}
                      {new Date(task.due_date).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>

              <button onClick={() => deleteTask.mutate(task.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '0.25rem' }}
                onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}>
                <Trash2 size={15} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </PageWrapper>
  )
}

const inputStyle = { width: '100%', background: 'var(--color-surface-2)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '0.75rem 1rem', color: 'var(--color-text)', fontSize: '0.9rem', outline: 'none' }
const btnPrimary = { display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: '10px', padding: '0.65rem 1.2rem', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' }
const btnGhost   = { background: 'transparent', color: 'var(--color-text-muted)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '0.65rem 1.25rem', cursor: 'pointer' }