import { useState, useEffect } from 'react'

function Hero({ user, setActiveSection }) {
  const [postcode, setPostcode] = useState('')
  const [currentSlide, setCurrentSlide] = useState(0)

  // Hero images with real-world photo URLs
  // You can replace these with your own image paths in /public folder
  const heroImages = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1920&q=80',
      title: 'Fresh Coffee',
      subtitle: 'Start your day right'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1920&q=80',
      title: 'Delicious Pizza',
      subtitle: 'Hot & fresh delivery'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1920&q=80',
      title: 'Gourmet Burgers',
      subtitle: 'Made with love'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1920&q=80',
      title: 'Asian Cuisine',
      subtitle: 'Authentic flavors'
    }
  ]

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(interval)
  }, [heroImages.length])

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }

  const handleSearch = () => {
    if (postcode.trim()) {
      console.log('Searching for postcode:', postcode)
      // Handle postcode search
    }
  }

  return (
    <section id="home" className="pt-24 pb-16 px-6 relative overflow-hidden min-h-[600px] flex items-center">
      {/* Background Slider with Real Images */}
      <div className="absolute inset-0 overflow-hidden">
        {heroImages.map((image, index) => (
          <div
            key={image.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url(${image.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {/* Dark Overlay for readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="text-left space-y-6">
            {/* Subtitle */}
            <p className="text-gray-300 text-lg">
              Order Restaurant food, takeaway and groceries.
            </p>

            {/* Main Headline */}
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              <span className="text-white">Feast Your Senses,</span>
              <br />
              <span className="text-yellow-400">Fast and Fresh</span>
            </h1>

            {/* Postcode Search */}
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <div className="flex-1 flex items-center bg-white rounded-md overflow-hidden shadow-lg">
                <input
                  type="text"
                  placeholder="Enter a postcode to see what we deliver"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="flex-1 px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none"
                />
                <button
                  onClick={handleSearch}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 font-semibold transition-all duration-300"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Order Now Button */}
            <div className="flex gap-4 mt-4 flex-wrap">
              <button 
                onClick={() => setActiveSection('menu')}
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-md font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                Order Now
              </button>
              {user?.role === 'admin' && (
                <button 
                  onClick={() => setActiveSection('admin')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                  Admin Dashboard
                </button>
              )}
            </div>
          </div>

          {/* Right Side - Image Slider */}
          <div className="relative flex items-center justify-center h-[500px]">
            {/* Slider Container */}
            <div className="relative w-full h-full max-w-lg">
              {heroImages.map((image, index) => (
                <div
                  key={image.id}
                  className={`absolute inset-0 transition-all duration-1000 rounded-2xl overflow-hidden ${
                    index === currentSlide
                      ? 'opacity-100 scale-100 translate-x-0'
                      : index < currentSlide
                      ? 'opacity-0 -translate-x-full'
                      : 'opacity-0 translate-x-full'
                  }`}
                >
                  <div className="relative w-full h-full">
                    {/* Real Image */}
                    <img 
                      src={image.image} 
                      alt={image.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    
                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                    
                    {/* Image Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white mb-1">{image.title}</h3>
                      <p className="text-gray-300">{image.subtitle}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/70 hover:bg-black/90 text-yellow-400 p-3 rounded-full transition-all duration-300 hover:scale-110 z-20 backdrop-blur-sm"
                aria-label="Previous slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/70 hover:bg-black/90 text-yellow-400 p-3 rounded-full transition-all duration-300 hover:scale-110 z-20 backdrop-blur-sm"
                aria-label="Next slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Slider Dots Indicator */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`transition-all duration-300 rounded-full ${
                      index === currentSlide
                        ? 'w-8 h-3 bg-yellow-400'
                        : 'w-3 h-3 bg-gray-600 hover:bg-gray-500'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
