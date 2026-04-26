import BottomNav from './BottomNav'
import Sidebar   from './Sidebar'
import TopBar    from './TopBar'
import { useLocation } from 'react-router-dom'
import { useMediaQuery } from '../../hooks/useMediaQuery'

const noNavRoutes = ['/login', '/register']

export default function PageWrapper({ children, title }) {
  const { pathname } = useLocation()
  const isDesktop    = useMediaQuery('(min-width: 768px)')
  const showNav      = !noNavRoutes.includes(pathname)

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--color-bg)' }}>
      {showNav && isDesktop  && <Sidebar />}
      {showNav && !isDesktop && <TopBar title={title} />}

      <main style={{
        marginLeft: showNav && isDesktop ? '220px' : '0',
        padding: isDesktop
          ? '2rem 2.5rem'
          : showNav ? '5rem 1.25rem calc(var(--bottom-nav-h) + 1.5rem)' : '0',
        minHeight: '100dvh',
        maxWidth: isDesktop ? 'none' : 480,
        marginRight: isDesktop ? '0' : 'auto',
      }}>
        {children}
      </main>

      {showNav && !isDesktop && <BottomNav />}
    </div>
  )
}