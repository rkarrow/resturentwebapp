import { useState, useEffect } from 'react'

function Navbar({ activeSection, setActiveSection, user, onLogout }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-gray-900/95 backdrop-blur-md shadow-xl' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => setActiveSection('home')}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <h1 className="text-3xl font-bold text-white">Order</h1>
            <span className="bg-yellow-400 text-black text-sm font-bold px-2 py-1 rounded">
              RK
            </span>
          </button>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex items-center space-x-1">
            <button 
              className={`px-4 py-2 rounded-md transition-all duration-300 font-medium ${
                activeSection === 'home' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-gray-300 hover:text-yellow-400'
              }`}
              onClick={() => setActiveSection('home')}
            >
              Home
            </button>
            <button 
              className={`px-4 py-2 rounded-md transition-all duration-300 font-medium ${
                activeSection === 'menu' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-gray-300 hover:text-yellow-400'
              }`}
              onClick={() => setActiveSection('menu')}
            >
              Browse Menu
            </button>
            <button 
              className="px-4 py-2 rounded-md transition-all duration-300 font-medium text-gray-300 hover:text-yellow-400"
              onClick={() => setActiveSection('offers')}
            >
              Special Offers
            </button>
            <button 
              className={`px-4 py-2 rounded-md transition-all duration-300 font-medium ${
                activeSection === 'restaurants' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-gray-300 hover:text-yellow-400'
              }`}
              onClick={() => setActiveSection('restaurants')}
            >
              Restaurants
            </button>
            <button 
              className="px-4 py-2 rounded-md transition-all duration-300 font-medium text-gray-300 hover:text-yellow-400"
              onClick={() => setActiveSection('track')}
            >
              Track Order
            </button>
            
            {user?.role === 'admin' && (
              <button 
                className="px-4 py-2 rounded-md transition-all duration-300 font-medium bg-yellow-400 hover:bg-yellow-500 text-black ml-2 shadow-lg hover:shadow-xl"
                onClick={() => setActiveSection('admin')}
              >
                🔧 Admin Panel
              </button>
            )}
          </div>

          {/* Auth Section & Mobile Menu Button */}
          <div className="flex items-center space-x-2">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden text-white p-2 hover:bg-gray-800 rounded-md transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {showMobileMenu ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {/* Auth Section */}
            {user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-md font-medium transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>{user.name?.split(' ')[0] || 'User'}</span>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-lg overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-700">
                    <p className="text-white font-medium">{user.name}</p>
                    <p className="text-gray-400 text-sm">{user.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      setShowUserMenu(false)
                      setActiveSection('profile')
                    }}
                    className="w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 transition-colors"
                  >
                    My Profile
                  </button>
                  <button
                    onClick={() => {
                      setShowUserMenu(false)
                      setActiveSection('orders')
                    }}
                    className="w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 transition-colors"
                  >
                    My Orders
                  </button>
                  <button
                    onClick={() => {
                      setShowUserMenu(false)
                      setActiveSection('settings')
                    }}
                    className="w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 transition-colors"
                  >
                    Settings
                  </button>
                  {user?.role === 'admin' && (
                    <button
                      onClick={() => {
                        setShowUserMenu(false)
                        setActiveSection('admin')
                      }}
                      className="w-full text-left px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold transition-colors border-t border-gray-700"
                    >
                      🔧 Admin Panel
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setShowUserMenu(false)
                      onLogout()
                    }}
                    className="w-full text-left px-4 py-2 text-red-400 hover:bg-gray-700 transition-colors border-t border-gray-700"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setActiveSection('login')}
                className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-md font-medium transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                <span>Login</span>
              </button>
              <button
                onClick={() => setActiveSection('signup')}
                className="flex items-center space-x-2 bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-md font-medium transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                <span>Sign Up</span>
              </button>
            </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-gray-800">
          <div className="container mx-auto px-6 py-4 space-y-2">
            <button 
              className={`w-full text-left px-4 py-3 rounded-md transition-all duration-300 font-medium ${
                activeSection === 'home' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-gray-300 hover:text-yellow-400 hover:bg-gray-800'
              }`}
              onClick={() => {
                setActiveSection('home')
                setShowMobileMenu(false)
              }}
            >
              Home
            </button>
            <button 
              className={`w-full text-left px-4 py-3 rounded-md transition-all duration-300 font-medium ${
                activeSection === 'menu' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-gray-300 hover:text-yellow-400 hover:bg-gray-800'
              }`}
              onClick={() => {
                setActiveSection('menu')
                setShowMobileMenu(false)
              }}
            >
              Browse Menu
            </button>
            <button 
              className="w-full text-left px-4 py-3 rounded-md transition-all duration-300 font-medium text-gray-300 hover:text-yellow-400 hover:bg-gray-800"
              onClick={() => {
                setActiveSection('offers')
                setShowMobileMenu(false)
              }}
            >
              Special Offers
            </button>
            <button 
              className={`w-full text-left px-4 py-3 rounded-md transition-all duration-300 font-medium ${
                activeSection === 'restaurants' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-gray-300 hover:text-yellow-400 hover:bg-gray-800'
              }`}
              onClick={() => {
                setActiveSection('restaurants')
                setShowMobileMenu(false)
              }}
            >
              Restaurants
            </button>
            <button 
              className="w-full text-left px-4 py-3 rounded-md transition-all duration-300 font-medium text-gray-300 hover:text-yellow-400 hover:bg-gray-800"
              onClick={() => {
                setActiveSection('track')
                setShowMobileMenu(false)
              }}
            >
              Track Order
            </button>
            
            {user?.role === 'admin' && (
              <button 
                className="w-full text-left px-4 py-3 rounded-md transition-all duration-300 font-medium bg-yellow-400 hover:bg-yellow-500 text-black mt-2 shadow-lg"
                onClick={() => {
                  setActiveSection('admin')
                  setShowMobileMenu(false)
                }}
              >
                🔧 Admin Panel
              </button>
            )}

            {!user && (
              <div className="pt-2 space-y-2 border-t border-gray-800">
                <button
                  onClick={() => {
                    setActiveSection('login')
                    setShowMobileMenu(false)
                  }}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white px-4 py-3 rounded-md font-medium transition-all duration-300"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    setActiveSection('signup')
                    setShowMobileMenu(false)
                  }}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-3 rounded-md font-medium transition-all duration-300"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
