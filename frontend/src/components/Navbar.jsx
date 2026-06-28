import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const location = useLocation()
  const { token, logout } = useAuth()
  const navigate = useNavigate()

  // Sidebar handles navigation on these pages — Navbar not needed
  if (location.pathname === '/dashboard' || location.pathname === '/tasks') return null

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="w-full bg-white shadow-sm px-8 py-4 flex items-center justify-between font-sans">
      <Link to="/login" className="text-blush-500 font-bold text-lg tracking-tight">
        SmartWorkspace
      </Link>
      <div>
        {token ? (
          <button onClick={handleLogout} className="text-sm font-semibold text-white bg-blush-400 hover:bg-blush-500 px-4 py-2 rounded-lg transition-colors">
            Logout
          </button>
        ) : location.pathname === '/login' ? (
          <Link to="/register" className="text-sm font-semibold text-white bg-blush-400 hover:bg-blush-500 px-4 py-2 rounded-lg transition-colors">
            Register
          </Link>
        ) : (
          <Link to="/login" className="text-sm font-semibold text-white bg-blush-400 hover:bg-blush-500 px-4 py-2 rounded-lg transition-colors">
            Login
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar