import { useState } from 'react'

function Payment({ cart, setActiveSection, user, setOrderData }) {
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [cardData, setCardData] = useState({
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  })
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleCardChange = (e) => {
    const { name, value } = e.target
    let formattedValue = value
    
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim()
    }
    if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d{0,2})/, '$1/$2').slice(0, 5)
    }
    
    setCardData(prev => ({...prev, [name]: formattedValue}))
    if (errorMessage) setErrorMessage('')
  }

  const validatePayment = () => {
    if (paymentMethod === 'card') {
      if (!cardData.cardName.trim()) {
        setErrorMessage('Cardholder name is required')
        return false
      }
      if (!cardData.cardNumber.replace(/\s/g, '').match(/^\d{16}$/)) {
        setErrorMessage('Invalid card number (16 digits required)')
        return false
      }
      if (!cardData.expiryDate.match(/^\d{2}\/\d{2}$/)) {
        setErrorMessage('Invalid expiry date (MM/YY format)')
        return false
      }
      if (!cardData.cvv.match(/^\d{3,4}$/)) {
        setErrorMessage('Invalid CVV (3-4 digits required)')
        return false
      }
    }
    return true
  }

  const handlePayment = async () => {
    if (!validatePayment()) return

    setLoading(true)
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))

      const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const tax = cartTotal * 0.1
      const delivery = 3.99
      const finalTotal = cartTotal + tax + delivery

      const deliveryInfo = JSON.parse(localStorage.getItem('deliveryInfo') || '{}')
      const orderId = Math.floor(Math.random() * 1000000).toString().padStart(6, '0')

      // Prepare payment data for MongoDB
      const paymentData = {
        orderId,
        userId: user?._id || null,
        items: cart,
        customer: {
          name: deliveryInfo.fullName || user?.name,
          email: deliveryInfo.email || user?.email,
          phone: deliveryInfo.phone,
          address: deliveryInfo.address,
          city: deliveryInfo.city,
          postalCode: deliveryInfo.postalCode
        },
        paymentDetails: {
          method: paymentMethod,
          cardName: paymentMethod === 'card' ? cardData.cardName : null,
          cardNumber: paymentMethod === 'card' ? cardData.cardNumber : null,
          cardBrand: paymentMethod === 'card' ? 'Visa' : null
        },
        amount: {
          subtotal: cartTotal,
          tax: tax,
          delivery: delivery,
          total: finalTotal
        },
        deliveryInfo: {
          time: deliveryInfo.deliveryTime,
          specialInstructions: deliveryInfo.specialInstructions,
          estimatedDelivery: new Date(Date.now() + 45 * 60 * 1000) // 45 minutes
        }
      }

      // Save payment to MongoDB
      const response = await fetch('http://localhost:5001/api/payments/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(paymentData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Payment failed')
      }

      // Create order data for confirmation
      const orderData = {
        orderId: data.payment.orderId,
        items: cart,
        subtotal: cartTotal,
        tax: tax,
        delivery: delivery,
        total: finalTotal,
        customer: paymentData.customer,
        deliveryTime: deliveryInfo.deliveryTime,
        specialInstructions: deliveryInfo.specialInstructions,
        paymentMethod: paymentMethod,
        status: 'confirmed',
        createdAt: new Date().toLocaleString(),
        transactionId: data.payment.transactionId
      }

      setOrderData(orderData)
      localStorage.removeItem('deliveryInfo')
      setActiveSection('confirmation')
    } catch (error) {
      setErrorMessage(error.message || 'Payment failed. Please try again.')
      console.error('Payment error:', error)
    } finally {
      setLoading(false)
    }
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = cartTotal * 0.1
  const delivery = 3.99
  const finalTotal = cartTotal + tax + delivery

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-white mb-8">Payment</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700 space-y-6">
              {/* Payment Method Selection */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Payment Method</h3>
                <div className="space-y-3">
                  <label className="flex items-center p-4 bg-gray-700/30 border-2 rounded-lg cursor-pointer transition-all"
                    style={{borderColor: paymentMethod === 'card' ? '#FBBF24' : '#4B5563'}}>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5"
                    />
                    <span className="ml-3 text-white font-medium">💳 Credit/Debit Card</span>
                  </label>
                  <label className="flex items-center p-4 bg-gray-700/30 border-2 rounded-lg cursor-pointer transition-all"
                    style={{borderColor: paymentMethod === 'wallet' ? '#FBBF24' : '#4B5563'}}>
                    <input
                      type="radio"
                      name="payment"
                      value="wallet"
                      checked={paymentMethod === 'wallet'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5"
                    />
                    <span className="ml-3 text-white font-medium">📱 Digital Wallet</span>
                  </label>
                  <label className="flex items-center p-4 bg-gray-700/30 border-2 rounded-lg cursor-pointer transition-all"
                    style={{borderColor: paymentMethod === 'cash' ? '#FBBF24' : '#4B5563'}}>
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={paymentMethod === 'cash'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5"
                    />
                    <span className="ml-3 text-white font-medium">💵 Cash on Delivery</span>
                  </label>
                </div>
              </div>

              {/* Card Details */}
              {paymentMethod === 'card' && (
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Card Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-300 font-medium mb-2">Cardholder Name</label>
                      <input
                        type="text"
                        name="cardName"
                        value={cardData.cardName}
                        onChange={handleCardChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-yellow-400 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-medium mb-2">Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={cardData.cardNumber}
                        onChange={handleCardChange}
                        placeholder="1234 5678 9012 3456"
                        maxLength="19"
                        className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-yellow-400 outline-none transition-all"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-300 font-medium mb-2">Expiry Date</label>
                        <input
                          type="text"
                          name="expiryDate"
                          value={cardData.expiryDate}
                          onChange={handleCardChange}
                          placeholder="MM/YY"
                          className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-yellow-400 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 font-medium mb-2">CVV</label>
                        <input
                          type="text"
                          name="cvv"
                          value={cardData.cvv}
                          onChange={handleCardChange}
                          placeholder="123"
                          maxLength="4"
                          className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-yellow-400 outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Digital Wallet Info */}
              {paymentMethod === 'wallet' && (
                <div className="bg-blue-900/30 border border-blue-600 rounded-lg p-4">
                  <p className="text-blue-300">
                    ℹ️ You'll be redirected to your digital wallet (Apple Pay, Google Pay, etc.) to complete the payment.
                  </p>
                </div>
              )}

              {/* Cash on Delivery Info */}
              {paymentMethod === 'cash' && (
                <div className="bg-green-900/30 border border-green-600 rounded-lg p-4">
                  <p className="text-green-300">
                    ℹ️ Pay with cash when your order is delivered. Make sure to have exact change.
                  </p>
                </div>
              )}

              {/* Error Message */}
              {errorMessage && (
                <div className="bg-red-900/30 border border-red-600 rounded-lg p-4">
                  <p className="text-red-300">{errorMessage}</p>
                </div>
              )}

              {/* Security Note */}
              <div className="bg-gray-700/50 rounded-lg p-4 border border-gray-600">
                <p className="text-gray-300 text-sm flex items-center gap-2">
                  🔒 Your payment information is encrypted and secure
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-yellow-400 rounded-2xl p-6 sticky top-24 h-fit">
              <h3 className="text-xl font-bold text-black mb-6">Order Summary</h3>
              <div className="space-y-3 mb-6 text-black max-h-64 overflow-y-auto">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3 text-black border-t-2 border-black pt-3">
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
                <div className="flex justify-between text-lg font-bold pt-3 border-t-2 border-black">
                  <span>Total:</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={handlePayment}
                disabled={loading}
                className={`w-full mt-6 font-bold py-3 rounded-lg transition-all ${
                  loading
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-black hover:bg-gray-800 text-yellow-400'
                }`}
              >
                {loading ? 'Processing Payment...' : 'Complete Payment'}
              </button>
              <button
                onClick={() => setActiveSection('checkout')}
                disabled={loading}
                className="w-full mt-3 bg-transparent border-2 border-black text-black font-bold py-3 rounded-lg hover:bg-black/10 transition-all disabled:opacity-50"
              >
                Back to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Payment
