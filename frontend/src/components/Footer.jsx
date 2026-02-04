function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-black to-gray-900 border-t border-orange-500/30 text-white py-12 px-4">
      <div className="container mx-auto max-w-6xl text-center">
        <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent animate-fade-in-down">FoodHub</h3>
        <p className="text-xl mb-6 text-gray-400">Your favorite food, just a click away</p>
        <div className="flex justify-center space-x-6 mb-8">
          <a href="#" className="text-3xl hover:scale-125 transform transition-all duration-300 animate-float hover:text-orange-500">📱</a>
          <a href="#" className="text-3xl hover:scale-125 transform transition-all duration-300 animate-float hover:text-orange-500" style={{animationDelay: '0.2s'}}>📧</a>
          <a href="#" className="text-3xl hover:scale-125 transform transition-all duration-300 animate-float hover:text-orange-500" style={{animationDelay: '0.4s'}}>🌐</a>
        </div>
        <p className="text-gray-500">© 2024 FoodHub. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
