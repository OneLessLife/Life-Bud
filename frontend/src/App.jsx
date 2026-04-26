import { Routes, Route, Navigate } from 'react-router-dom'
import Login          from './pages/Login'
import Register       from './pages/Register'
import Dashboard      from './pages/Dashboard'
import Goals          from './pages/Goals'
import Tasks          from './pages/Tasks'
import Water          from './pages/Water'
import Weight         from './pages/Weight'
import Stats          from './pages/Stats'
import Finance        from './pages/Finance'
import Profile        from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'

const P = ({ children }) => <ProtectedRoute>{children}</ProtectedRoute>

export default function App() {
  return (
    <Routes>
      <Route path="/"          element={<Navigate to="/dashboard" replace />} />
      <Route path="/login"     element={<Login />} />
      <Route path="/register"  element={<Register />} />
      <Route path="/dashboard" element={<P><Dashboard /></P>} />
      <Route path="/goals"     element={<P><Goals /></P>} />
      <Route path="/tasks"     element={<P><Tasks /></P>} />
      <Route path="/water"     element={<P><Water /></P>} />
      <Route path="/weight"    element={<P><Weight /></P>} />
      <Route path="/stats"     element={<P><Stats /></P>} />
      <Route path="/finance"   element={<P><Finance /></P>} />
      <Route path="/profile"   element={<P><Profile /></P>} />
    </Routes>
  )
}