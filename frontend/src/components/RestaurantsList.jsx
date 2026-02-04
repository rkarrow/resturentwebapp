import { useState, useMemo } from 'react'
import { restaurantsData } from '../data/restaurants'

function RestaurantsList({ setActiveSection, setSelectedRestaurant }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCuisine, setSelectedCuisine] = useState('All')
  const [sortBy, setSortBy] = useState('rating')
  const [viewMode, setViewMode] = useState('grid') // grid or list

  // Extract unique cuisines
  const cuisines = ['All', ...new Set(restaurantsData.map(r => r.cuisine.split(' & ')[0]))]

  // Filter and sort restaurants
  const filteredRestaurants = useMemo(() => {
    let filtered = restaurantsData.filter(restaurant => {
      const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCuisine = selectedCuisine === 'All' || restaurant.cuisine.includes(selectedCuisine)
      return matchesSearch && matchesCuisine
    })

    // Sort
    switch (sortBy) {
      case 'rating':
        return [...filtered].sort((a, b) => b.rating - a.rating)
      case 'delivery':
        return [...filtered].sort((a, b) => {
          const aTime = parseInt(a.deliveryTime)
          const bTime = parseInt(b.deliveryTime)
          return aTime - bTime
        })
      case 'name':
        return [...filtered].sort((a, b) => a.name.localeCompare(b.name))
      default:
        return filtered
    }
  }, [searchQuery, selectedCuisine, sortBy])

  const handleViewRestaurant = (restaurant) => {
    setSelectedRestaurant && setSelectedRestaurant(restaurant)
    setActiveSection('menu')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Restaurants</h1>
          <p className="text-gray-400 text-lg">Explore our partner restaurants and find your favorite cuisines</p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700 mb-12">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search restaurants or cuisines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all"
              />
            </div>
          </div>

          {/* Filters and Controls */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Cuisine Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Cuisine Type</label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {cuisines.map(cuisine => (
                  <button
                    key={cuisine}
                    onClick={() => setSelectedCuisine(cuisine)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all text-sm ${
                      selectedCuisine === cuisine
                        ? 'bg-yellow-400 text-black font-medium'
                        : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Sort By</label>
              <div className="space-y-2">
                {[
                  { value: 'rating', label: '⭐ Highest Rating' },
                  { value: 'delivery', label: '⏱️ Fastest Delivery' },
                  { value: 'name', label: '🔤 Alphabetical' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all text-sm ${
                      sortBy === option.value
                        ? 'bg-yellow-400 text-black font-medium'
                        : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* View Mode */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">View</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`flex-1 px-4 py-2 rounded-lg transition-all font-medium ${
                    viewMode === 'grid'
                      ? 'bg-yellow-400 text-black'
                      : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  Grid
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex-1 px-4 py-2 rounded-lg transition-all font-medium ${
                    viewMode === 'list'
                      ? 'bg-yellow-400 text-black'
                      : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  List
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-400">
            Showing <span className="text-yellow-400 font-bold">{filteredRestaurants.length}</span> of <span className="text-yellow-400 font-bold">{restaurantsData.length}</span> restaurants
          </p>
        </div>

        {/* Restaurants Display */}
        {filteredRestaurants.length === 0 ? (
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-12 border border-gray-700 text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-bold text-white mb-2">No Restaurants Found</h3>
            <p className="text-gray-400">Try adjusting your search or filters</p>
          </div>
        ) : viewMode === 'grid' ? (
          // Grid View
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map(restaurant => (
              <div
                key={restaurant.id}
                className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl overflow-hidden hover:border-yellow-400 transition-all group cursor-pointer hover:shadow-2xl hover:shadow-yellow-400/20"
              >
                {/* Restaurant Image/Icon */}
                <div className="bg-gradient-to-br from-yellow-400/10 to-orange-500/10 p-8 text-center group-hover:from-yellow-400/20 group-hover:to-orange-500/20 transition-all">
                  <div className="text-6xl mb-2 group-hover:scale-110 transition-transform">{restaurant.image}</div>
                </div>

                {/* Restaurant Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{restaurant.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{restaurant.cuisine}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-700">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-400 text-lg">⭐</span>
                      <div>
                        <p className="text-gray-400 text-xs">Rating</p>
                        <p className="text-white font-bold">{restaurant.rating}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-orange-400 text-lg">⏱️</span>
                      <div>
                        <p className="text-gray-400 text-xs">Delivery</p>
                        <p className="text-white font-bold text-sm">{restaurant.deliveryTime}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <button
                      onClick={() => handleViewRestaurant(restaurant)}
                      className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-lg transition-all"
                    >
                      Browse Menu
                    </button>
                    <button className="w-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 font-medium py-2 rounded-lg transition-all">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // List View
          <div className="space-y-4">
            {filteredRestaurants.map(restaurant => (
              <div
                key={restaurant.id}
                className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl p-6 hover:border-yellow-400 transition-all flex items-center gap-6 group hover:shadow-2xl hover:shadow-yellow-400/20"
              >
                {/* Icon */}
                <div className="text-5xl flex-shrink-0 group-hover:scale-110 transition-transform">{restaurant.image}</div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-1">{restaurant.name}</h3>
                  <p className="text-gray-400 mb-3">{restaurant.cuisine}</p>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-400">⭐</span>
                      <span className="text-white font-semibold">{restaurant.rating} Rating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-orange-400">⏱️</span>
                      <span className="text-white font-semibold">{restaurant.deliveryTime}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 flex-shrink-0">
                  <button
                    onClick={() => handleViewRestaurant(restaurant)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-lg transition-all whitespace-nowrap"
                  >
                    Order Now
                  </button>
                  <button className="border border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 font-medium px-4 py-3 rounded-lg transition-all">
                    💬
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { icon: '🚚', title: 'Fast Delivery', description: 'Get your food delivered within 15-40 minutes' },
            { icon: '💚', title: 'Quality Guaranteed', description: 'Only partner with trusted restaurants' },
            { icon: '⭐', title: 'Top Rated', description: 'All restaurants are carefully selected for quality' }
          ].map((item, idx) => (
            <div key={idx} className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl p-6 text-center">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="text-white font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RestaurantsList
