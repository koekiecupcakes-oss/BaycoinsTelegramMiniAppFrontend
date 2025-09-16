import { useLocation, useNavigate } from 'react-router-dom'
import { Home, Gamepad2, DollarSign, User } from 'lucide-react'

const BottomNavigation = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard', color: 'text-cyan-400' },
    { path: '/games', icon: Gamepad2, label: 'Games', color: 'text-green-400' },
    { path: '/earn', icon: DollarSign, label: 'Earn', color: 'text-purple-400' },
    { path: '/profile', icon: User, label: 'Profile', color: 'text-pink-400' }
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="neon-glass mx-4 mb-4 rounded-2xl">
        <div className="flex items-center justify-around py-3">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? `${item.color} nav-icon` 
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                <Icon 
                  size={24} 
                  className={`transition-all duration-300 ${
                    isActive ? 'scale-110' : 'scale-100'
                  }`}
                />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default BottomNavigation

