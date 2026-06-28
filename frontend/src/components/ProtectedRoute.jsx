import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children }) {
  const { token } = useAuth()
  // No token = not logged in = go to login page
  if (!token) return <Navigate to="/login" />
  // Token exists = render the actual page
  return children
}

export default ProtectedRoute