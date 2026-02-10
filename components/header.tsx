export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"></div>
          <span className="font-bold text-xl text-black">SoCreative</span>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-6">
          <button className="text-black font-medium hover:text-gray-600 transition">
            Log in
          </button>
          <button className="px-6 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition">
            Book a demo
          </button>
        </div>
      </div>
    </header>
  )
}
