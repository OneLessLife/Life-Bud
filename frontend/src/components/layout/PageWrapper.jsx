import Sidebar from './Sidebar'

export default function PageWrapper({ children }) {
  return (
    <div style={{ display: 'flex', minHeight: '100dvh', background: 'var(--color-bg)' }}>
      <Sidebar />
      <main style={{
        marginLeft: '220px',
        flex: 1,
        padding: '2rem',
        minHeight: '100dvh',
      }}>
        {children}
      </main>
    </div>
  )
}