import { useAuthStore } from '../../stores/authStore'

export default function TopBar({ title }) {
  const user = useAuthStore((s) => s.user)

  return (
    <header style={{
      position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 480,
      padding: '1rem 1.25rem 0.75rem',
      background: 'linear-gradient(to bottom, var(--color-bg) 80%, transparent)',
      zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{
          width: 30, height: 30,
          background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
          borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.9rem', boxShadow: '0 0 12px rgba(139,92,246,0.4)',
        }}>⚡</div>
        <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text)' }}>Life Bud</span>
      </div>
      {title && <h1 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--color-text)', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>{title}</h1>}
      <div style={{
        width: 34, height: 34, borderRadius: '50%',
        background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.8rem', fontWeight: 700, color: '#fff',
        boxShadow: '0 0 10px rgba(139,92,246,0.3)',
      }}>
        {user?.username?.[0]?.toUpperCase() ?? 'U'}
      </div>
    </header>
  )
}