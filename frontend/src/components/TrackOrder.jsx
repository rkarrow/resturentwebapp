import { useState, useEffect } from 'react'

function TrackOrder({ user }) {
  const [orders, setOrders] = useState([])
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setOrders([])
        setLoading(false)
        return
      }

      const response = await fetch('http://localhost:5001/api/orders', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (response.ok) {
        const data = await response.json()
        setOrders(data)
        if (data.length > 0) {
          setSelectedOrder(data[0])
        }
      } else {
        // Use demo orders if API fails
        setOrders(demoOrders)
        if (demoOrders.length > 0) {
          setSelectedOrder(demoOrders[0])
        }
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
      // Use demo orders on error
      setOrders(demoOrders)
      if (demoOrders.length > 0) {
        setSelectedOrder(demoOrders[0])
      }
    } finally {
      setLoading(false)
    }
  }

  // Demo orders for demonstration
  const demoOrders = [
    {
      id: "ORD-001",
      restaurant: "Sunset Bistro",
      items: [
        { name: "Margherita Pizza", quantity: 2, price: 13.99 },
        { name: "Garlic Bread", quantity: 1, price: 5.99 }
      ],
      totalPrice: 33.97,
      status: "Delivered",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      deliveredAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 45 * 60 * 1000),
      estimatedTime: "25-30 min",
      deliveryAddress: "123 Main St, New York, NY 10001"
    },
    {
      id: "ORD-002",
      restaurant: "Golden Spice",
      items: [
        { name: "Butter Chicken", quantity: 1, price: 12.99 },
        { name: "Biryani", quantity: 2, price: 14.99 }
      ],
      totalPrice: 42.97,
      status: "In Transit",
      createdAt: new Date(Date.now() - 30 * 60 * 1000),
      deliveredAt: null,
      estimatedTime: "20 min",
      deliveryAddress: "123 Main St, New York, NY 10001"
    },
    {
      id: "ORD-003",
      restaurant: "Orange Flame",
      items: [
        { name: "BBQ Ribs", quantity: 1, price: 16.99 },
        { name: "Grilled Salmon", quantity: 1, price: 15.99 }
      ],
      totalPrice: 32.98,
      status: "Confirmed",
      createdAt: new Date(),
      deliveredAt: null,
      estimatedTime: "35-40 min",
      deliveryAddress: "123 Main St, New York, NY 10001"
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'text-green-400 bg-green-500/10'
      case 'In Transit':
        return 'text-blue-400 bg-blue-500/10'
      case 'Confirmed':
        return 'text-yellow-400 bg-yellow-500/10'
      case 'Cancelled':
        return 'text-red-400 bg-red-500/10'
      default:
        return 'text-gray-400 bg-gray-700/10'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered':
        return '✓'
      case 'In Transit':
        return '🚚'
      case 'Confirmed':
        return '✓'
      case 'Cancelled':
        return '✕'
      default:
        return '⧖'
    }
  }

  const getProgressSteps = (status) => {
    const steps = [
      { name: 'Order Placed', completed: true },
      { name: 'Confirmed', completed: ['Confirmed', 'In Transit', 'Delivered'].includes(status) },
      { name: 'Preparing', completed: ['In Transit', 'Delivered'].includes(status) },
      { name: 'In Transit', completed: ['In Transit', 'Delivered'].includes(status) },
      { name: 'Delivered', completed: status === 'Delivered' }
    ]
    return steps
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12 flex items-center justify-center">
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-12 border border-gray-700 text-center max-w-md">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <h2 className="text-2xl font-bold text-white mb-2">Sign In Required</h2>
          <p className="text-gray-400 mb-6">Please sign in to track your orders</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Track Your Order</h1>
          <p className="text-gray-400">Monitor your delivery in real-time</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin">
              <svg className="w-12 h-12 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <p className="text-gray-400 mt-4">Loading your orders...</p>
          </div>
        ) : (displayOrders.length === 0 ? (
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-12 border border-gray-700 text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <h2 className="text-2xl font-bold text-white mb-2">No Orders Yet</h2>
            <p className="text-gray-400">Start ordering your favorite meals today!</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Orders List */}
            <div className="lg:col-span-1">
              <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700 overflow-hidden">
                <div className="p-6 border-b border-gray-700">
                  <h2 className="text-xl font-bold text-white">Your Orders</h2>
                </div>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {displayOrders.map(order => (
                    <button
                      key={order.id}
                      onClick={() => setSelectedOrder(order)}
                      className={`w-full text-left px-6 py-4 border-l-4 transition-all ${
                        selectedOrder?.id === order.id
                          ? 'bg-gray-700/50 border-l-yellow-400'
                          : 'border-l-transparent hover:bg-gray-700/30'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <p className="font-semibold text-white">{order.restaurant}</p>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm">{order.id}</p>
                      <p className="text-yellow-400 font-bold text-sm mt-1">${order.totalPrice.toFixed(2)}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Details */}
            {selectedOrder && (
              <div className="lg:col-span-2 space-y-6">
                {/* Status Card */}
                <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">{selectedOrder.restaurant}</h2>
                      <p className="text-gray-400">Order #{selectedOrder.id}</p>
                    </div>
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold ${getStatusColor(selectedOrder.status)}`}>
                      {getStatusIcon(selectedOrder.status)}
                    </div>
                  </div>

                  {/* Progress Steps */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-4">
                      {getProgressSteps(selectedOrder.status).map((step, idx) => (
                        <div key={idx} className="flex flex-col items-center flex-1">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 font-bold text-sm ${
                            step.completed
                              ? 'bg-yellow-400 text-black'
                              : 'bg-gray-700 text-gray-400'
                          }`}>
                            ✓
                          </div>
                          <p className={`text-xs text-center ${step.completed ? 'text-white' : 'text-gray-400'}`}>
                            {step.name}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-yellow-400 transition-all duration-500"
                        style={{
                          width: `${
                            selectedOrder.status === 'Delivered' ? 100 :
                            selectedOrder.status === 'In Transit' ? 75 :
                            selectedOrder.status === 'Confirmed' ? 50 :
                            25
                          }%`
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Timing Info */}
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-700">
                    <div>
                      <p className="text-gray-400 text-sm">Ordered</p>
                      <p className="text-white font-semibold">{selectedOrder.createdAt.toLocaleTimeString()}</p>
                      <p className="text-gray-500 text-xs">{selectedOrder.createdAt.toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Estimated Delivery</p>
                      <p className="text-yellow-400 font-semibold">{selectedOrder.estimatedTime}</p>
                      {selectedOrder.deliveredAt && (
                        <p className="text-gray-500 text-xs">Delivered {selectedOrder.deliveredAt.toLocaleTimeString()}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Items Card */}
                <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700">
                  <h3 className="text-lg font-bold text-white mb-4">Order Items</h3>
                  <div className="space-y-3 mb-4">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center py-3 border-b border-gray-700 last:border-b-0">
                        <div>
                          <p className="text-white font-medium">{item.name}</p>
                          <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-yellow-400 font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-700 pt-4">
                    <div className="flex justify-between text-gray-400 mb-2">
                      <span>Subtotal</span>
                      <span>${selectedOrder.totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-400 mb-4">
                      <span>Delivery Fee</span>
                      <span>$2.99</span>
                    </div>
                    <div className="flex justify-between text-white font-bold text-lg border-t border-gray-700 pt-4">
                      <span>Total</span>
                      <span className="text-yellow-400">${(selectedOrder.totalPrice + 2.99).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <span>📍</span> Delivery Address
                  </h3>
                  <p className="text-white">{selectedOrder.deliveryAddress}</p>
                  <button className="mt-4 w-full border border-gray-600 hover:border-yellow-400 text-white py-2 rounded-lg transition-all">
                    View on Map
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrackOrder
