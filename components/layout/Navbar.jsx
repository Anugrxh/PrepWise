import { useState, useRef, useEffect } from 'react'
import { Brain, ChevronDown, LogOut, User, Settings } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const { user, logout } = useAuth()
  const dropdownRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = async () => {
    try {
      await logout() // call API + clear storage
      toast.success('Logged out successfully')
    } catch (err) {
      toast.error('Failed to log out')
      console.error('Logout error:', err)
    } finally {
      setIsDropdownOpen(false)
    }
  }

  return (
    <nav className="glass sticky top-0 z-50 border-b border-dark-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-primary-500 to-purple-600 rounded-xl">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">PrepWise</h1>
              <p className="text-xs text-dark-300 -mt-1">Interview Coach</p>
            </div>
          </div>

          {/* User Section */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              className="flex items-center space-x-3 px-4 py-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 transition-all duration-200"
            >
              <img
                src={user?.avatar}
                alt={user?.name || 'User avatar'}
                className="w-8 h-8 rounded-full"
              />
              <div className="text-left hidden sm:block">
                <p className="text-sm font-medium text-white">
                  {user?.name || 'User'}
                </p>
                <p className="text-xs text-dark-300">{user?.email}</p>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-dark-400 transition-transform duration-200 ${
                  isDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 glass rounded-xl shadow-2xl border border-dark-600/50 py-2 animate-slide-up">
                <div className="px-4 py-3 border-b border-dark-600/50">
                  <p className="text-sm font-medium text-white">{user?.name}</p>
                  <p className="text-xs text-dark-300 truncate">
                    {user?.email}
                  </p>
                </div>

                <div className="py-2">
                  <button className="flex items-center w-full px-4 py-2 text-sm text-dark-200 hover:text-white hover:bg-dark-700/50 transition-colors">
                    <User className="w-4 h-4 mr-3" />
                    Profile
                  </button>
                  <button className="flex items-center w-full px-4 py-2 text-sm text-dark-200 hover:text-white hover:bg-dark-700/50 transition-colors">
                    <Settings className="w-4 h-4 mr-3" />
                    Settings
                  </button>
                </div>

                <div className="border-t border-dark-600/50 pt-2">
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut className="w-4 h-4 mr-3" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
