import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Plus, Trash2, TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import PageWrapper from '../components/layout/PageWrapper'
import { useFinance, useAddTransaction, useDeleteTransaction } from '../hooks/useFinance'

const CATS = { income: ['Salary','Freelance','Investment','Gift','Other'], expense: ['Food','Transport','Housing','Health','Entertainment','Shopping','Bills','Other'] }
const CAT_COLORS = ['#7c3aed','#06b6d4','#22c55e','#f97316','#ef4444','#8b5cf6','#ec4899','#14b8a6']

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--color-surface-2)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '0.75rem', fontSize: '0.85rem' }}>
      <p style={{ color: 'var(--color-text-muted)' }}>{payload[0].name}</p>
      <p style={{ fontWeight: 700, color: 'var(--color-text)' }}>€{payload[0].value?.toFixed(2)}</p>
    </div>
  )
}

export default function Finance() {
  const { data: transactions = [], isLoading } = useFinance()
  const addTx    = useAddTransaction()
  const deleteTx = useDeleteTransaction()

  const [showForm, setShowForm] = useState(false)
  const [tab, setTab]           = useState('overview')
  const [form, setForm]         = useState({ type: 'expense', amount: '', category: 'Food', description: '', date: new Date().toISOString().split('T')[0] })

  const income   = transactions.filter(t => t.type === 'income').reduce((s, t) => s + parseFloat(t.amount), 0)
  const expense  = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + parseFloat(t.amount), 0)
  const balance  = income - expense
  const savingsRate = income > 0 ? Math.round((balance / income) * 100) : 0

  // Group expenses by category for pie
  const expByCategory = CATS.expense.map((cat, i) => ({
    name: cat,
    value: transactions.filter(t => t.type === 'expense' && t.category === cat).reduce((s, t) => s + parseFloat(t.amount), 0),
    color: CAT_COLORS[i],
  })).filter(c => c.value > 0)

  // Last 6 months bar chart
  const monthlyData = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date(); d.setMonth(d.getMonth() - (5 - i))
    const m = d.toLocaleDateString('en-GB', { month: 'short' })
    const y = d.getFullYear(); const mo = d.getMonth()
    const inc = transactions.filter(t => { const td = new Date(t.date); return td.getMonth() === mo && td.getFullYear() === y && t.type === 'income' }).reduce((s, t) => s + parseFloat(t.amount), 0)
    const exp = transactions.filter(t => { const td = new Date(t.date); return td.getMonth() === mo && td.getFullYear() === y && t.type === 'expense' }).reduce((s, t) => s + parseFloat(t.amount), 0)
    return { month: m, income: inc, expense: exp }
  })

  const handleAdd = async (e) => {
    e.preventDefault()
    await addTx.mutateAsync({ ...form, amount: parseFloat(form.amount) })
    setForm({ type: 'expense', amount: '', category: 'Food', description: '', date: new Date().toISOString().split('T')[0] })
    setShowForm(false)
  }

  return (
    <PageWrapper>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-text)' }}>Finance 💰</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>Track income & expenses</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={btnPrimary}><Plus size={16} /> Add Transaction</button>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Balance', value: `€${balance.toFixed(2)}`, icon: <Wallet size={18} />, color: balance >= 0 ? '#22c55e' : '#ef4444' },
          { label: 'Income',  value: `€${income.toFixed(2)}`,  icon: <ArrowUpRight size={18} />, color: '#22c55e' },
          { label: 'Expenses',value: `€${expense.toFixed(2)}`, icon: <ArrowDownRight size={18} />, color: '#ef4444' },
          { label: 'Savings Rate', value: `${savingsRate}%`,   icon: <TrendingUp size={18} />, color: savingsRate > 20 ? '#22c55e' : savingsRate > 0 ? '#f97316' : '#ef4444' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '14px', padding: '1.25rem' }}>
            <div style={{ color: s.color, marginBottom: '0.5rem' }}>{s.icon}</div>
            <p style={{ fontSize: '1.4rem', fontWeight: 700, color: s.color }}>{s.value}</p>
            <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Add Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} style={{ overflow: 'hidden', marginBottom: '1.5rem' }}>
            <form onSubmit={handleAdd} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-primary)', borderRadius: '16px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontWeight: 600, color: 'var(--color-text)' }}>New Transaction</h3>

              {/* Type Toggle */}
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['expense','income'].map(t => (
                  <button key={t} type="button" onClick={() => setForm({ ...form, type: t, category: t === 'income' ? 'Salary' : 'Food' })}
                    style={{ flex: 1, padding: '0.6rem', borderRadius: '10px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem',
                      background: form.type === t ? (t === 'income' ? '#22c55e' : '#ef4444') : 'var(--color-surface-2)',
                      color: form.type === t ? '#fff' : 'var(--color-text-muted)' }}>
                    {t === 'income' ? '↑ Income' : '↓ Expense'}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <input type="number" step="0.01" placeholder="Amount (€)" required value={form.amount}
                  onChange={e => setForm({ ...form, amount: e.target.value })} style={inputStyle} />
                <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={inputStyle}>
                  {CATS[form.type].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={inputStyle} />
                <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={inputStyle} />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="submit" disabled={addTx.isPending} style={btnPrimary}>{addTx.isPending ? 'Saving...' : 'Save'}</button>
                <button type="button" onClick={() => setShowForm(false)} style={btnGhost}>Cancel</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {['overview','transactions'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '0.4rem 1rem', borderRadius: '99px', border: tab === t ? 'none' : '1px solid var(--color-border)',
            background: tab === t ? 'var(--color-primary)' : 'var(--color-surface)',
            color: tab === t ? '#fff' : 'var(--color-text-muted)', fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer', textTransform: 'capitalize',
          }}>{t}</button>
        ))}
      </div>

      {tab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {/* Monthly Bar */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}>
            <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text)', marginBottom: '1.25rem' }}>Monthly Overview</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyData} barSize={16}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="income"  fill="#22c55e" radius={[4,4,0,0]} />
                <Bar dataKey="expense" fill="#ef4444" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '0.75rem' }}>
              <span style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />Income</span>
              <span style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />Expenses</span>
            </div>
          </motion.div>

          {/* Expense Pie */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}>
            <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text)', marginBottom: '1.25rem' }}>Expense Breakdown</p>
            {expByCategory.length === 0 ? (
              <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>No expenses yet</div>
            ) : (
              <>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={expByCategory} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                      {expByCategory.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', marginTop: '0.5rem' }}>
                  {expByCategory.map(c => (
                    <span key={c.name} style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: c.color, display: 'inline-block' }} />{c.name}
                    </span>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}

      {tab === 'transactions' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem' }}>
          {transactions.length === 0 ? (
            <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '2rem', fontSize: '0.875rem' }}>No transactions yet</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[...transactions].sort((a,b) => new Date(b.date) - new Date(a.date)).map((tx, i) => (
                <motion.div key={tx.id ?? i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: 'var(--color-surface-2)', borderRadius: '10px', border: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: 36, height: 36, borderRadius: '10px', background: tx.type === 'income' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {tx.type === 'income' ? <ArrowUpRight size={16} color="#22c55e" /> : <ArrowDownRight size={16} color="#ef4444" />}
                    </div>
                    <div>
                      <p style={{ fontWeight: 500, fontSize: '0.875rem', color: 'var(--color-text)' }}>{tx.description || tx.category}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{tx.category} · {new Date(tx.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <p style={{ fontWeight: 700, fontSize: '0.95rem', color: tx.type === 'income' ? '#22c55e' : '#ef4444' }}>
                      {tx.type === 'income' ? '+' : '-'}€{parseFloat(tx.amount).toFixed(2)}
                    </p>
                    <button onClick={() => deleteTx.mutate(tx.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '0.25rem' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </PageWrapper>
  )
}

const inputStyle = { width: '100%', background: 'var(--color-surface-2)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '0.75rem 1rem', color: 'var(--color-text)', fontSize: '0.9rem', outline: 'none' }
const btnPrimary = { display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: '10px', padding: '0.65rem 1.2rem', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' }
const btnGhost   = { background: 'transparent', color: 'var(--color-text-muted)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '0.65rem 1.25rem', cursor: 'pointer' }