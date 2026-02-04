function Features() {
  const features = [
    { icon: '🚚', title: 'Fast Delivery', desc: 'Get your food delivered in 30 minutes' },
    { icon: '🍽️', title: 'Fresh Meals', desc: 'Made with the freshest ingredients' },
    { icon: '💳', title: 'Easy Payment', desc: 'Multiple secure payment options' }
  ]

  return (
    <section className="py-20 px-4 bg-gray-900/80 backdrop-blur-sm border-t border-gray-800">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-8 bg-gray-800/60 border border-gray-700 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-orange-500/20 transform hover:scale-105 transition-all duration-300 animate-fade-in-up hover:border-orange-500/50"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <div className="text-6xl mb-4 animate-float" style={{animationDelay: `${index * 0.3}s`}}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
