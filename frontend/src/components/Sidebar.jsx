import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: '📊' },
    { label: 'Tasks', path: '/tasks', icon: '✅' },
  ]

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-blush-500 flex flex-col py-8 px-6">
      <div className="mb-10">
        <h1 className="text-white font-bold text-xl tracking-tight">SmartWorkspace</h1>
        <p className="text-white/50 text-xs mt-1">Productivity Platform</p>
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
              ${location.pathname === item.path
                ? 'bg-white text-blush-500'
                : 'text-white hover:bg-white/10'
              }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="border-t border-white/20 pt-6">
        {/* user?.name uses optional chaining — won't crash if user is null */}
        <p className="text-white text-sm font-medium">{user?.name || 'User'}</p>
        <p className="text-white/60 text-xs mb-4">{user?.email || ''}</p>
        <button
          onClick={handleLogout}
          className="text-sm text-white/70 hover:text-white transition-colors"
        >
          → Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar