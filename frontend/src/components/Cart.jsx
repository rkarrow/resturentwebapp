import { useState } from 'react'

function Cart({ cart, setCart, setActiveSection, totalPrice }) {
  const [quantities, setQuantities] = useState(cart.reduce((acc, item) => ({...acc, [item.id]: item.quantity}), {}))

  const updateQuantity = (itemId, qty) => {
    if (qty <= 0) {
      setCart(cart.filter(item => item.id !== itemId))
      const newQty = {...quantities}
      delete newQty[itemId]
      setQuantities(newQty)
    } else {
      setQuantities({...quantities, [itemId]: qty})
    }
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * (quantities[item.id] || item.quantity), 0)
  const tax = cartTotal * 0.1
  const delivery = 3.99
  const finalTotal = cartTotal + tax + delivery

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-12 border border-gray-700 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Your Cart is Empty</h2>
            <p className="text-gray-400 mb-8">Add items from the menu to get started</p>
            <button
              onClick={() => setActiveSection('menu')}
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-3 rounded-lg font-bold transition-all"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-white mb-8">Your Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="bg-gray-700/30 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <span className="text-3xl">{item.image}</span>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold">{item.name}</h3>
                      <p className="text-yellow-400 font-bold">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.id, (quantities[item.id] || item.quantity) - 1)}
                      className="bg-gray-600 hover:bg-gray-700 text-white w-8 h-8 rounded"
                    >
                      -
                    </button>
                    <span className="text-white font-bold w-8 text-center">
                      {quantities[item.id] || item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, (quantities[item.id] || item.quantity) + 1)}
                      className="bg-gray-600 hover:bg-gray-700 text-white w-8 h-8 rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => updateQuantity(item.id, 0)}
                      className="ml-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-yellow-400 rounded-2xl p-6 sticky top-24 h-fit">
              <h3 className="text-xl font-bold text-black mb-6">Order Summary</h3>
              <div className="space-y-3 mb-6 text-black">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (10%):</span>
                  <span className="font-bold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery:</span>
                  <span className="font-bold">${delivery.toFixed(2)}</span>
                </div>
                <div className="border-t-2 border-black pt-3 flex justify-between text-lg">
                  <span className="font-bold">Total:</span>
                  <span className="font-bold">${finalTotal.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={() => setActiveSection('checkout')}
                className="w-full bg-black hover:bg-gray-800 text-yellow-400 font-bold py-3 rounded-lg transition-all"
              >
                Proceed to Checkout
              </button>
              <button
                onClick={() => setActiveSection('menu')}
                className="w-full mt-3 bg-transparent border-2 border-black text-black font-bold py-3 rounded-lg hover:bg-black/10 transition-all"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
