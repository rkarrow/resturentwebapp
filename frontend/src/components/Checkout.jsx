import { useState } from 'react'

function Checkout({ cart, setActiveSection, user }) {
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    deliveryTime: 'asap',
    specialInstructions: '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({...prev, [name]: value}))
    if (errors[name]) {
      setErrors(prev => ({...prev, [name]: ''}))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.address.trim()) newErrors.address = 'Address is required'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleContinue = () => {
    if (validateForm()) {
      localStorage.setItem('deliveryInfo', JSON.stringify(formData))
      setActiveSection('payment')
    }
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = cartTotal * 0.1
  const delivery = 3.99
  const finalTotal = cartTotal + tax + delivery

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-white mb-8">Delivery Information</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700 space-y-6">
              {/* Personal Info */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Personal Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg bg-gray-700 text-white border ${
                        errors.fullName ? 'border-red-500' : 'border-gray-600'
                      }`}
                      placeholder="Your name"
                    />
                    {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-300 font-medium mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg bg-gray-700 text-white border ${
                        errors.email ? 'border-red-500' : 'border-gray-600'
                      }`}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-gray-300 font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg bg-gray-700 text-white border ${
                        errors.phone ? 'border-red-500' : 'border-gray-600'
                      }`}
                      placeholder="+1 (555) 123-4567"
                    />
                    {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Delivery Address</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-300 font-medium mb-2">Street Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg bg-gray-700 text-white border ${
                        errors.address ? 'border-red-500' : 'border-gray-600'
                      }`}
                      placeholder="123 Main Street"
                    />
                    {errors.address && <p className="text-red-400 text-sm mt-1">{errors.address}</p>}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 font-medium mb-2">City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg bg-gray-700 text-white border ${
                          errors.city ? 'border-red-500' : 'border-gray-600'
                        }`}
                        placeholder="New York"
                      />
                      {errors.city && <p className="text-red-400 text-sm mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-gray-300 font-medium mb-2">Postal Code</label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg bg-gray-700 text-white border ${
                          errors.postalCode ? 'border-red-500' : 'border-gray-600'
                        }`}
                        placeholder="10001"
                      />
                      {errors.postalCode && <p className="text-red-400 text-sm mt-1">{errors.postalCode}</p>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Options */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Delivery Time</h3>
                <select
                  name="deliveryTime"
                  value={formData.deliveryTime}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600"
                >
                  <option value="asap">As Soon As Possible</option>
                  <option value="30">In 30 minutes</option>
                  <option value="60">In 1 hour</option>
                  <option value="90">In 1.5 hours</option>
                  <option value="120">In 2 hours</option>
                </select>
              </div>

              {/* Special Instructions */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Special Instructions</h3>
                <textarea
                  name="specialInstructions"
                  value={formData.specialInstructions}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 resize-none"
                  rows="4"
                  placeholder="Any special requests? (e.g., no onions, extra sauce)"
                />
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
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
                onClick={handleContinue}
                className="w-full mt-6 bg-black hover:bg-gray-800 text-yellow-400 font-bold py-3 rounded-lg transition-all"
              >
                Continue to Payment
              </button>
              <button
                onClick={() => setActiveSection('cart')}
                className="w-full mt-3 bg-transparent border-2 border-black text-black font-bold py-3 rounded-lg hover:bg-black/10 transition-all"
              >
                Edit Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
