import { useState, useEffect } from 'react'

function OrderConfirmation({ orderData, setActiveSection, user }) {
  const [showTracking, setShowTracking] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(25)

  useEffect(() => {
    if (!showTracking) return

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 60000) // Update every minute

    return () => clearInterval(timer)
  }, [showTracking])

  // Sample order data if not provided
  const order = orderData || {
    orderNumber: `ORD-${Date.now().toString().slice(-6)}`,
    restaurant: 'Sunset Bistro',
    restaurantImage: '🍕',
    items: [
      { name: 'Margherita Pizza', quantity: 2, price: 13.99 },
      { name: 'Garlic Bread', quantity: 1, price: 5.99 }
    ],
    subtotal: 33.97,
    deliveryFee: 2.99,
    tax: 3.60,
    total: 40.56,
    estimatedTime: '25-30 min',
    deliveryAddress: '123 Main St, New York, NY 10001',
    timestamp: new Date()
  }

  const handleTrackOrder = () => {
    setActiveSection('track')
  }

  const handleOrderAgain = () => {
    setActiveSection('menu')
  }

  const handleHome = () => {
    setActiveSection('home')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12">
      <div className="container mx-auto px-6">
        {/* Success Animation */}
        <div className="flex justify-center mb-12">
          <div className="relative w-32 h-32">
            <div className="absolute inset-0 animate-pulse">
              <div className="w-full h-full rounded-full border-8 border-yellow-400/30"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg className="w-12 h-12 text-green-400 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Order Confirmed! 🎉</h1>
          <p className="text-xl text-gray-400">Your delicious meal is on its way</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Number Card */}
            <div className="bg-gradient-to-br from-yellow-400/20 to-orange-500/20 backdrop-blur-xl rounded-2xl p-8 border border-yellow-400/30">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Order Number</p>
                  <h2 className="text-3xl font-bold text-white">{order.orderNumber}</h2>
                </div>
                <div className="text-5xl">{order.restaurantImage}</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Restaurant</p>
                  <p className="text-white font-semibold">{order.restaurant}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Estimated Time</p>
                  <p className="text-yellow-400 font-bold">{order.estimatedTime}</p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-6">Order Items</h3>
              <div className="space-y-4 mb-6">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center py-3 border-b border-gray-700 last:border-b-0">
                    <div>
                      <p className="text-white font-medium">{item.name}</p>
                      <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-yellow-400 font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-gray-700 pt-6 space-y-3">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery Fee</span>
                  <span>${order.deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax</span>
                  <span>${order.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg border-t border-gray-700 pt-3">
                  <span>Total</span>
                  <span className="text-yellow-400">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span>📍</span> Delivery Address
              </h3>
              <p className="text-white mb-4">{order.deliveryAddress}</p>
              <button className="w-full border border-gray-600 hover:border-yellow-400 text-white py-3 rounded-lg transition-all font-medium">
                View on Map
              </button>
            </div>

            {/* Next Steps */}
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700">
              <h3 className="text-lg font-bold text-white mb-6">What's Next?</h3>
              <div className="space-y-4">
                {[
                  { step: 1, title: 'Order Confirmed', description: 'Your order has been received and confirmed', icon: '✓', completed: true },
                  { step: 2, title: 'Restaurant Preparing', description: 'Your meal is being prepared with care', icon: '👨‍🍳', completed: false },
                  { step: 3, title: 'Out for Delivery', description: 'Your order is on its way to you', icon: '🚚', completed: false },
                  { step: 4, title: 'Delivered', description: 'Enjoy your delicious meal!', icon: '🎉', completed: false }
                ].map((item) => (
                  <div key={item.step} className={`flex gap-4 p-4 rounded-lg ${item.completed ? 'bg-yellow-400/10 border border-yellow-400/30' : 'bg-gray-700/30 border border-gray-600'}`}>
                    <div className={`text-2xl flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      item.completed ? 'bg-green-500 text-white' : 'bg-gray-600 text-gray-300'
                    }`}>
                      {item.completed ? '✓' : item.step}
                    </div>
                    <div>
                      <p className={`font-semibold ${item.completed ? 'text-yellow-400' : 'text-white'}`}>{item.title}</p>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Actions */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700 sticky top-24">
              <h3 className="text-lg font-bold text-white mb-6">Quick Actions</h3>
              <div className="space-y-4">
                <button
                  onClick={handleTrackOrder}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <span>📍</span> Track Order
                </button>
                <button
                  onClick={handleOrderAgain}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <span>🛒</span> Order Again
                </button>
                <button
                  onClick={handleHome}
                  className="w-full border border-gray-600 hover:border-yellow-400 text-white font-medium py-3 rounded-lg transition-all"
                >
                  Home
                </button>
              </div>
            </div>

            {/* Delivery Time Card */}
            <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-xl rounded-2xl p-6 border border-orange-400/30">
              <div className="text-center">
                <p className="text-gray-400 text-sm mb-3">⏱️ Estimated Delivery</p>
                <p className="text-3xl font-bold text-white mb-2">{order.estimatedTime}</p>
                <p className="text-yellow-400 text-sm">Your food arrives between then</p>
              </div>
            </div>

            {/* Customer Support */}
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700">
              <h4 className="text-white font-bold mb-4">Need Help?</h4>
              <div className="space-y-3">
                <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-lg transition-all text-gray-300 hover:text-white flex items-center gap-2">
                  <span>💬</span> Contact Support
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-lg transition-all text-gray-300 hover:text-white flex items-center gap-2">
                  <span>❓</span> FAQs
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-lg transition-all text-gray-300 hover:text-white flex items-center gap-2">
                  <span>📞</span> Call Us
                </button>
              </div>
            </div>

            {/* Order Info */}
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700 text-sm">
              <p className="text-gray-400 mb-3">Order Time</p>
              <p className="text-white font-semibold">{order.timestamp.toLocaleTimeString()}</p>
              <p className="text-gray-500 text-xs">{order.timestamp.toLocaleDateString()}</p>
              {user && (
                <>
                  <p className="text-gray-400 mt-4 mb-1">Ordered by</p>
                  <p className="text-white font-semibold">{user.name}</p>
                </>
              )}
            </div>

            {/* Promotional Banner */}
            <div className="bg-gradient-to-br from-yellow-400/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-yellow-400/30">
              <p className="text-gray-300 text-sm mb-3">💝 Refer a friend and save!</p>
              <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 rounded-lg transition-all text-sm">
                Share Code
              </button>
            </div>
          </div>
        </div>

        {/* Satisfaction Guarantee */}
        <div className="mt-12 bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700 text-center">
          <p className="text-lg text-white mb-2">✨ 100% Satisfaction Guaranteed</p>
          <p className="text-gray-400">If you're not satisfied with your order, we'll make it right or give you a refund.</p>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmation
