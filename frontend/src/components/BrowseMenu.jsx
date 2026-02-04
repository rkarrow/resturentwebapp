import { useState, useEffect } from 'react'
import { restaurantsData } from '../data/restaurants'

function BrowseMenu({ selectedRestaurant, setActiveSection, setOrderData, appCart, setAppCart }) {
  const [currentRestaurant, setCurrentRestaurant] = useState(selectedRestaurant || restaurantsData[0])
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [cart, setCart] = useState(appCart || [])
  const [showCart, setShowCart] = useState(false)

  // Sample menu items for demonstration
  const sampleMenuItems = {
    1: [
      { id: 1, name: "Butter Chicken", price: 12.99, image: "🍗", description: "Creamy tomato-based curry" },
      { id: 2, name: "Biryani", price: 14.99, image: "🍚", description: "Fragrant basmati rice dish" },
      { id: 3, name: "Paneer Tikka", price: 9.99, image: "🧀", description: "Grilled cottage cheese" },
      { id: 4, name: "Samosas", price: 5.99, image: "📦", description: "Crispy fried pastries" },
    ],
    2: [
      { id: 5, name: "Margherita Pizza", price: 13.99, image: "🍕", description: "Classic tomato & cheese" },
      { id: 6, name: "Carbonara Pasta", price: 11.99, image: "🍝", description: "Creamy Italian pasta" },
      { id: 7, name: "Bruschetta", price: 7.99, image: "🍞", description: "Garlic toasted bread" },
      { id: 8, name: "Tiramisu", price: 8.99, image: "🍰", description: "Classic Italian dessert" },
    ],
    3: [
      { id: 9, name: "BBQ Ribs", price: 16.99, image: "🥩", description: "Smoky grilled ribs" },
      { id: 10, name: "Grilled Steak", price: 18.99, image: "🥩", description: "Premium beef steak" },
      { id: 11, name: "Grilled Salmon", price: 15.99, image: "🐟", description: "Fresh Atlantic salmon" },
      { id: 12, name: "Grilled Vegetables", price: 8.99, image: "🥦", description: "Seasonal vegetables" },
    ],
    4: [
      { id: 13, name: "Ramen Bowl", price: 12.99, image: "🍜", description: "Asian noodle soup" },
      { id: 14, name: "Sushi Platter", price: 16.99, image: "🍱", description: "Assorted fresh sushi" },
      { id: 15, name: "Gyoza Dumplings", price: 8.99, image: "🥟", description: "Pan-fried dumplings" },
      { id: 16, name: "Miso Soup", price: 4.99, image: "🍲", description: "Traditional soy soup" },
    ],
    5: [
      { id: 17, name: "Quinoa Bowl", price: 10.99, image: "🥗", description: "Superfood salad" },
      { id: 18, name: "Smoothie Bowl", price: 9.99, image: "🥑", description: "Frozen fruit blend" },
      { id: 19, name: "Grilled Chicken Salad", price: 11.99, image: "🥬", description: "Fresh greens & chicken" },
      { id: 20, name: "Green Juice", price: 6.99, image: "🥤", description: "Freshly pressed juice" },
    ],
    6: [
      { id: 21, name: "Pad Thai", price: 11.99, image: "🥡", description: "Stir-fried noodles" },
      { id: 22, name: "Green Curry", price: 12.99, image: "🍲", description: "Spicy coconut curry" },
      { id: 23, name: "Spring Rolls", price: 7.99, image: "🌯", description: "Fresh vegetables wrapped" },
      { id: 24, name: "Mango Sticky Rice", price: 6.99, image: "🥭", description: "Sweet rice dessert" },
    ],
  }

  useEffect(() => {
    setMenuItems(sampleMenuItems[currentRestaurant.id] || [])
  }, [currentRestaurant])

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id)
    let newCart
    if (existingItem) {
      newCart = cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      )
    } else {
      newCart = [...cart, { ...item, quantity: 1 }]
    }
    setCart(newCart)
    if (setAppCart) setAppCart(newCart)
  }

  const removeFromCart = (itemId) => {
    const newCart = cart.filter(item => item.id !== itemId)
    setCart(newCart)
    if (setAppCart) setAppCart(newCart)
  }

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
    } else {
      const newCart = cart.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      )
      setCart(newCart)
      if (setAppCart) setAppCart(newCart)
    }
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-white mb-12">Browse Menu</h1>

        <div className="flex gap-8 flex-col lg:flex-row">
          {/* Left: Restaurants List */}
          <div className="lg:w-1/4">
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700 sticky top-24">
              <h2 className="text-xl font-bold text-white mb-4">Restaurants</h2>
              <div className="space-y-2">
                {restaurantsData.map(restaurant => (
                  <button
                    key={restaurant.id}
                    onClick={() => setCurrentRestaurant(restaurant)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      currentRestaurant.id === restaurant.id
                        ? 'bg-yellow-400 text-black font-medium'
                        : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{restaurant.name}</p>
                        <p className="text-xs opacity-75">{restaurant.cuisine}</p>
                      </div>
                      <span className="text-lg">{restaurant.image}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Middle: Menu Items */}
          <div className="lg:w-2/4">
            {currentRestaurant && (
              <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-white">{currentRestaurant.name}</h2>
                    <p className="text-gray-400 text-sm mt-1">{currentRestaurant.cuisine}</p>
                  </div>
                  <span className="text-5xl">{currentRestaurant.image}</span>
                </div>

                <div className="grid gap-4">
                  {menuItems.map(item => (
                    <div
                      key={item.id}
                      className="bg-gray-700/30 border border-gray-600 rounded-xl p-4 hover:border-yellow-400 transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{item.image}</span>
                            <div>
                              <h3 className="text-white font-semibold">{item.name}</h3>
                              <p className="text-gray-400 text-sm">{item.description}</p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-yellow-400 font-bold text-lg">${item.price.toFixed(2)}</p>
                          <button
                            onClick={() => addToCart(item)}
                            className="mt-2 bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-1 rounded-lg font-medium transition-all text-sm"
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Shopping Cart */}
          <div className="lg:w-1/4">
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">Your Cart</h2>
                <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold">
                  {cart.length}
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-400 text-sm">Your cart is empty</p>
                  <p className="text-gray-500 text-xs mt-2">Add items to get started</p>
                </div>
              ) : (
                <>
                  <div className="space-y-3 mb-4 max-h-80 overflow-y-auto">
                    {cart.map(item => (
                      <div key={item.id} className="bg-gray-700/50 rounded-lg p-3">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="text-white font-medium text-sm">{item.name}</p>
                            <p className="text-yellow-400 font-bold">${item.price.toFixed(2)}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-400 hover:text-red-500 text-sm"
                          >
                            ✕
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="bg-gray-600 hover:bg-gray-500 text-white px-2 py-1 rounded text-xs"
                          >
                            −
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                            className="w-12 bg-gray-600 text-white text-center py-1 rounded text-xs"
                            min="1"
                          />
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="bg-gray-600 hover:bg-gray-500 text-white px-2 py-1 rounded text-xs"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-600 pt-4 space-y-3">
                    <div className="flex justify-between text-gray-400">
                      <span>Subtotal</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Delivery Fee</span>
                      <span>$2.99</span>
                    </div>
                    <div className="flex justify-between font-bold text-white text-lg border-t border-gray-600 pt-3">
                      <span>Total</span>
                      <span className="text-yellow-400">${(totalPrice + 2.99).toFixed(2)}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveSection('cart')}
                    disabled={cart.length === 0}
                    className={`w-full font-bold py-3 rounded-lg transition-all mt-4 ${
                      cart.length === 0
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        : 'bg-yellow-400 hover:bg-yellow-500 text-black'
                    }`}
                  >
                    {cart.length === 0 ? 'Add Items to Cart' : `Proceed to Cart (${cart.length})`}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BrowseMenu
