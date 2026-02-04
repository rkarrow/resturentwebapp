import { useState, useEffect } from 'react'

function SpecialOffers() {
  const [offers, setOffers] = useState([])

  useEffect(() => {
    // Sample special offers
    setOffers([
      {
        id: 1,
        title: "Flash Sale: 50% Off",
        description: "Get 50% discount on all pizzas at Sunset Bistro",
        discount: "50%",
        code: "PIZZA50",
        restaurant: "Sunset Bistro",
        validTill: "Jan 25, 2026",
        category: "pizza",
        image: "🍕",
        originalPrice: "$15.99",
        salePrice: "$7.99"
      },
      {
        id: 2,
        title: "Free Delivery Weekend",
        description: "Free delivery on all orders above $20 this weekend",
        discount: "Free",
        code: "FREEDEL",
        restaurant: "All Restaurants",
        validTill: "Jan 26, 2026",
        category: "delivery",
        image: "🚚",
        originalPrice: "$2.99",
        salePrice: "$0.00"
      },
      {
        id: 3,
        title: "Buy 1 Get 1 Free",
        description: "Order any burger and get one free at Orange Flame",
        discount: "BOGO",
        code: "BURGER2X",
        restaurant: "Orange Flame",
        validTill: "Jan 23, 2026",
        category: "burgers",
        image: "🍔",
        originalPrice: "$12.99",
        salePrice: "Buy 1 Get 1"
      },
      {
        id: 4,
        title: "First Order Discount",
        description: "Get $15 off on your first order with us",
        discount: "$15 OFF",
        code: "FIRST15",
        restaurant: "All Restaurants",
        validTill: "Feb 28, 2026",
        category: "firstorder",
        image: "🎉",
        originalPrice: "$15.00",
        salePrice: "Discount Applied"
      },
      {
        id: 5,
        title: "Healthy Bowl Special",
        description: "25% off on all salads and smoothie bowls",
        discount: "25%",
        code: "HEALTH25",
        restaurant: "Citrus Delight",
        validTill: "Jan 30, 2026",
        category: "healthy",
        image: "🥗",
        originalPrice: "$10.99",
        salePrice: "$8.24"
      },
      {
        id: 6,
        title: "Asian Cuisine Festival",
        description: "Flat $5 off on orders from Golden Spice and Yellow Lantern",
        discount: "$5 OFF",
        code: "ASIAN5",
        restaurant: "Golden Spice, Yellow Lantern",
        validTill: "Jan 27, 2026",
        category: "asian",
        image: "🥡",
        originalPrice: "Variable",
        salePrice: "$5 OFF"
      },
      {
        id: 7,
        title: "Bundle Deal: Family Meal",
        description: "2 mains + 1 dessert + drinks at 30% discount",
        discount: "30%",
        code: "FAMILY30",
        restaurant: "Sunset Bistro",
        validTill: "Jan 29, 2026",
        category: "bundle",
        image: "👨‍👩‍👧‍👦",
        originalPrice: "$50+",
        salePrice: "30% OFF"
      },
      {
        id: 8,
        title: "Late Night Munchies",
        description: "Order after 10 PM and get 20% cashback on next order",
        discount: "20% Cashback",
        code: "LATENIGHT",
        restaurant: "All Restaurants",
        validTill: "Every Night",
        category: "cashback",
        image: "🌙",
        originalPrice: "20%",
        salePrice: "Cashback"
      },
    ])
  }, [])

  const [copiedCode, setCopiedCode] = useState(null)

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Special Offers</h1>
          <p className="text-gray-400 text-lg">Discover amazing deals and save on your favorite meals</p>
        </div>

        {/* Offers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {offers.map(offer => (
            <div
              key={offer.id}
              className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl overflow-hidden hover:border-yellow-400 transition-all hover:shadow-2xl hover:shadow-yellow-400/20"
            >
              {/* Offer Header with Image */}
              <div className="relative bg-gradient-to-br from-yellow-400/10 to-orange-500/10 p-6 text-center">
                <div className="text-6xl mb-3">{offer.image}</div>
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm">
                  {offer.discount}
                </div>
              </div>

              {/* Offer Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{offer.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{offer.description}</p>

                {/* Price Info */}
                <div className="bg-gray-700/50 rounded-lg p-3 mb-4">
                  <p className="text-gray-400 text-xs mb-1">Restaurant</p>
                  <p className="text-white font-medium">{offer.restaurant}</p>
                </div>

                {/* Valid Till */}
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                  <span>⏰</span>
                  <span>Valid till {offer.validTill}</span>
                </div>

                {/* Coupon Code */}
                <div className="bg-gray-700/50 rounded-lg p-3 mb-4">
                  <p className="text-gray-400 text-xs mb-2">Coupon Code</p>
                  <div className="flex items-center justify-between">
                    <code className="text-yellow-400 font-bold text-lg">{offer.code}</code>
                    <button
                      onClick={() => copyToClipboard(offer.code)}
                      className={`px-3 py-1 rounded transition-all text-sm font-medium ${
                        copiedCode === offer.code
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-600 hover:bg-gray-500 text-gray-200'
                      }`}
                    >
                      {copiedCode === offer.code ? '✓ Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                {/* Price Comparison */}
                <div className="border-t border-gray-700 pt-4 mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Original Price</span>
                    <span className="text-gray-500 line-through">{offer.originalPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-yellow-400 font-bold">Sale Price</span>
                    <span className="text-yellow-400 font-bold">{offer.salePrice}</span>
                  </div>
                </div>

                {/* Action Button */}
                <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-lg transition-all">
                  Claim Offer
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">How to Use Offers</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Browse Offers", description: "Check out our latest deals and discounts" },
              { step: 2, title: "Copy Code", description: "Click the copy button to get the coupon code" },
              { step: 3, title: "Place Order", description: "Add items to cart and proceed to checkout" },
              { step: 4, title: "Apply & Save", description: "Paste the code at checkout and enjoy savings" }
            ].map(item => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-yellow-400 text-black rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                  {item.step}
                </div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SpecialOffers
