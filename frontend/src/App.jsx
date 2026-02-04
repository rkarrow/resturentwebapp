import { useState, useEffect, useRef } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Restaurants from './components/Restaurants'
import RestaurantsList from './components/RestaurantsList'
import Features from './components/Features'
import Footer from './components/Footer'
import Login from './components/Login'
import AdminLogin from './components/AdminLogin'
import Signup from './components/Signup'
import BrowseMenu from './components/BrowseMenu'
import SpecialOffers from './components/SpecialOffers'
import TrackOrder from './components/TrackOrder'
import OrderConfirmation from './components/OrderConfirmation'
import AdminDashboard from './components/Admin/AdminDashboard'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import Payment from './components/Payment'
import { restaurantsData } from './data/restaurants'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [user, setUser] = useState(null)
  const [selectedRestaurant, setSelectedRestaurant] = useState(restaurantsData[0])
  const [orderData, setOrderData] = useState(null)
  const [cart, setCart] = useState([])
  const isUpdatingHashRef = useRef(false)

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (err) {
        console.error('Failed to parse user data:', err)
      }
    }
  }, [])

  // Sync URL hash with activeSection
  useEffect(() => {
    // Wait a bit for user to load from localStorage, then read hash
    const timer = setTimeout(() => {
      const hash = window.location.hash.slice(1) // Remove the # symbol
      if (hash) {
        setActiveSection(hash)
      }
    }, 100)

    // Listen for hash changes (when user types in URL or uses browser back/forward)
    const handleHashChange = () => {
      // Ignore hash changes that we triggered programmatically
      if (isUpdatingHashRef.current) {
        isUpdatingHashRef.current = false
        return
      }
      
      const newHash = window.location.hash.slice(1)
      if (newHash) {
        setActiveSection(newHash)
      } else {
        setActiveSection('home')
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  // Update URL hash when activeSection changes (but avoid infinite loop)
  useEffect(() => {
    const currentHash = window.location.hash.slice(1)
    if (activeSection && activeSection !== 'home' && currentHash !== activeSection) {
      isUpdatingHashRef.current = true
      window.location.hash = activeSection
    } else if (activeSection === 'home' && currentHash) {
      // Remove hash for home
      isUpdatingHashRef.current = true
      window.history.replaceState(null, '', window.location.pathname)
    }
  }, [activeSection])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    setActiveSection('home')
  }

  // Debug logging
  useEffect(() => {
    if (activeSection === 'admin') {
      console.log('🔍 Admin Debug Info:', {
        activeSection,
        user,
        userRole: user?.role,
        isAdmin: user?.role === 'admin',
        localStorageUser: localStorage.getItem('user')
      })
    }
  }, [activeSection, user])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {activeSection === 'admin' && user?.role === 'admin' ? (
        <AdminDashboard setActiveSection={setActiveSection} user={user} setUser={setUser} />
      ) : activeSection === 'admin' ? (
        // Show access denied if trying to access admin but not admin
        <>
          <Navbar 
            activeSection={activeSection} 
            setActiveSection={setActiveSection}
            user={user}
            onLogout={handleLogout}
          />
          <div className="min-h-screen flex items-center justify-center pt-20 px-4">
            <div className="text-center bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700 shadow-2xl max-w-md w-full">
              <div className="text-6xl mb-4">🔒</div>
              <h2 className="text-3xl font-bold text-white mb-4">Access Denied</h2>
              <p className="text-gray-400 mb-4">
                {!user 
                  ? 'Please log in to access this page.'
                  : `You need administrator privileges to access this page.`
                }
              </p>
              
              {/* Debug Info */}
              <div className="bg-gray-900/50 rounded-lg p-4 mb-6 text-left text-sm">
                <p className="text-gray-300 mb-2"><strong>Debug Info:</strong></p>
                <p className="text-gray-400">User logged in: {user ? 'Yes' : 'No'}</p>
                {user && (
                  <>
                    <p className="text-gray-400">User role: <span className="text-yellow-400">{user?.role || 'none'}</span></p>
                    <p className="text-gray-400">User email: {user?.email || 'N/A'}</p>
                    <p className="text-gray-400">User name: {user?.name || 'N/A'}</p>
                  </>
                )}
                <p className="text-gray-400 mt-2">Required role: <span className="text-green-400">admin</span></p>
              </div>
              
              <div className="space-y-3">
                {!user && (
                  <button
                    onClick={() => setActiveSection('login')}
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded-lg transition-all duration-200"
                  >
                    Go to Login
                  </button>
                )}
                <button
                  onClick={() => setActiveSection('home')}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200"
                >
                  Go to Home
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <Navbar 
            activeSection={activeSection} 
            setActiveSection={setActiveSection}
            user={user}
            onLogout={handleLogout}
          />
          
          {activeSection === 'home' && (
            <>
              <Hero user={user} setActiveSection={setActiveSection} />
              <Restaurants 
                restaurants={restaurantsData} 
                setActiveSection={setActiveSection}
                setSelectedRestaurant={setSelectedRestaurant}
              />
              <Features />
              <Footer />
            </>
          )}

          {activeSection === 'login' && (
            <Login setActiveSection={setActiveSection} setUser={setUser} />
          )}

          {activeSection === 'admin-login' && (
            <AdminLogin setActiveSection={setActiveSection} setUser={setUser} />
          )}

          {activeSection === 'signup' && (
            <Signup setActiveSection={setActiveSection} setUser={setUser} />
          )}

          {activeSection === 'menu' && (
            <BrowseMenu 
              selectedRestaurant={selectedRestaurant}
              setActiveSection={setActiveSection}
              setOrderData={setOrderData}
              appCart={cart}
              setAppCart={setCart}
            />
          )}

          {activeSection === 'cart' && (
            <Cart 
              cart={cart}
              setCart={setCart}
              setActiveSection={setActiveSection}
              totalPrice={cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
            />
          )}

          {activeSection === 'checkout' && (
            <Checkout 
              cart={cart}
              setActiveSection={setActiveSection}
              user={user}
            />
          )}

          {activeSection === 'payment' && (
            <Payment 
              cart={cart}
              setActiveSection={setActiveSection}
              user={user}
              setOrderData={setOrderData}
            />
          )}

          {activeSection === 'restaurants' && (
            <RestaurantsList 
              setActiveSection={setActiveSection}
              setSelectedRestaurant={setSelectedRestaurant}
            />
          )}

          {activeSection === 'offers' && (
            <SpecialOffers />
          )}

          {activeSection === 'track' && (
            <TrackOrder user={user} />
          )}

          {activeSection === 'confirmation' && (
            <OrderConfirmation 
              orderData={orderData}
              setActiveSection={setActiveSection}
              user={user}
            />
          )}
        </>
      )}
    </div>
  )
}

export default App
