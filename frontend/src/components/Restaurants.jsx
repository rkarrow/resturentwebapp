function Restaurants({ restaurants, setActiveSection, setSelectedRestaurant }) {
  const handleOrderNow = (restaurant) => {
    if (setSelectedRestaurant) {
      setSelectedRestaurant(restaurant)
    }
    if (setActiveSection) {
      setActiveSection('menu')
    }
  }

  return (
    <section id="restaurants" className="py-20 px-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 animate-fade-in-down">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Top Restaurants
            </span>
          </h2>
          <p className="text-xl text-gray-400">Choose from our curated selection of amazing restaurants</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurants.map((restaurant, index) => (
            <div
              key={restaurant.id}
              className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-3xl p-6 shadow-lg hover:shadow-2xl hover:shadow-orange-500/20 transform hover:scale-105 transition-all duration-300 cursor-pointer hover:border-orange-500/50 animate-fade-in-up"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="text-7xl text-center mb-4 animate-float" style={{animationDelay: `${index * 0.2}s`}}>
                {restaurant.image}
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{restaurant.name}</h3>
              <p className="text-gray-400 mb-4">{restaurant.cuisine}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-yellow-400 text-xl">⭐</span>
                  <span className="font-semibold text-white">{restaurant.rating}</span>
                </div>
                <div className="flex items-center space-x-2 text-orange-400">
                  <span>⏱️</span>
                  <span className="font-medium">{restaurant.deliveryTime}</span>
                </div>
              </div>
              <button 
                onClick={() => handleOrderNow(restaurant)}
                className="w-full mt-6 bg-gradient-to-r from-yellow-500 to-orange-500 text-black py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-orange-500/50 transform hover:scale-105 transition-all duration-300"
              >
                Order Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Restaurants
