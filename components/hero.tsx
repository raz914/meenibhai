export function Hero() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Heading */}
        <h1 className="text-6xl md:text-7xl font-black text-black mb-8 leading-tight">
          The better way to create video and design at scale
        </h1>

        {/* Subheading */}
        <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
          Leverage top global talent and tech-enabled workflows to produce high-quality video and design quickly and affordably.
        </p>

        {/* CTA Button */}
        <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full font-bold text-lg hover:shadow-lg transition">
          Book a demo
        </button>
      </div>
    </section>
  )
}
