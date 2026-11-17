export default function Hero() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-gradient-to-b from-emerald-50 via-white to-white">

      {/* Brand */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-center text-gray-900 tracking-tight">
        🌾 FarmLink <span className="text-emerald-600">Pakistan</span>
      </h1>

      {/* Subtitle */}
      <p className="mt-4 text-xl md:text-2xl font-medium text-gray-700 text-center">
        Buy Fresh Farm Products Directly
      </p>

      {/* Description */}
      <p className="mt-3 text-gray-500 text-center max-w-xl">
        Connect farmers and buyers across Pakistan with fair pricing, transparency, and fresh agricultural produce.
      </p>

      {/* Search */}
      <div className="mt-8 w-full max-w-lg relative">
        <input
          className="w-full px-5 py-4 rounded-2xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 text-gray-700"
          placeholder="Search wheat, rice, fruits..."
        />

        <button className="absolute right-2 top-2 bg-emerald-600 text-white px-5 py-2 rounded-xl hover:bg-emerald-700 transition">
          Search
        </button>
      </div>

      {/* Tags */}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {["Wheat", "Rice", "Fruits", "Vegetables"].map((item, i) => (
          <span
            key={i}
            className="px-6 py-2 rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 hover:bg-emerald-50 hover:border-emerald-200 cursor-pointer transition font-medium"
          >
            {item}
          </span>
        ))}
      </div>

    </div>
  );
}