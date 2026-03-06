import Text from "./Text";

export default function Banner() {
  return (
    <section
      className="relative w-full min-w-screen bg-cover bg-center bg-no-repeat text-white"
      style={{ backgroundImage: "url('/coffeebanner.png')" }}
    >
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-28 flex flex-col items-center text-center">
        
        {/* Brand */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          <Text />
        </h1>

        {/* Tagline */}
        <p className="mt-6 text-xl md:text-2xl text-gray-300 font-medium">
          Good Roast. No Bullshit.
        </p>

        {/* Description */}
        <p className="mt-6 max-w-2xl text-gray-400 text-lg">
          Premium beans. Precision roasting. Zero compromises. 
          Just brutally good coffee for people who actually care.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex gap-4 flex-wrap justify-center">
          <button className="bg-amber-500 hover:bg-amber-600 text-black px-8 py-3 rounded-full font-semibold transition duration-300">
            Shop Now
          </button>

          <button className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-full font-semibold transition duration-300">
            Explore Roasts
          </button>
        </div>
      </div>
    </section>
  );
}