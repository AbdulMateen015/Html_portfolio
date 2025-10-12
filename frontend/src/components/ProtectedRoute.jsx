import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

export default function ProtectedRoute({ role, children }) {
  const location = useLocation()
  const { user } = useAuth()

  if (!user) {
    const to = role === 'recruiter' ? '/login/recruiter' : '/login/customer'
    return <Navigate to={to} state={{ from: location }} replace />
  }

  if (role && user.role !== role) {
    return <Navigate to={user.role === 'recruiter' ? '/recruiter/dashboard' : '/customer/visas'} replace />
  }

  return children
}
