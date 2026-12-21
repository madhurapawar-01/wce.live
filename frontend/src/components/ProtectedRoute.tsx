
import { Navigate, Outlet } from 'react-router-dom'

interface ProtectedRouteProps {
  requiredRole: 'ADMIN' | 'STUDENT'
}

function ProtectedRoute({ requiredRole }: ProtectedRouteProps) {
  const token = localStorage.getItem('wce-token')
  const storedUser = localStorage.getItem('wce-user')

  if (!token || !storedUser) {
    return <Navigate to="/login" replace />
  }

  try {
    const user = JSON.parse(storedUser)

    if (user.role !== requiredRole) {
      return <Navigate to="/" replace />
    }

    return <Outlet />
  } catch {
    localStorage.removeItem('wce-user')
    localStorage.removeItem('wce-token')

    return <Navigate to="/login" replace />
  }
}

export default ProtectedRoute
