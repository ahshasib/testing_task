export default function HeroBottom() {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-12 max-w-6xl -mt-10 lg:-mt-20 pb-16 lg:pb-20 px-5">

      {/* LEFT (Image first on mobile) */}
      <div className="relative flex items-center justify-center">

        <div className="absolute w-40 h-64 md:w-56 md:h-80 lg:w-64 lg:h-96 animate-spin-slow -left-10 md:-left-16 lg:-left-20 top-6 md:top-8 lg:top-10 z-10">
          <img src="textR.png" />
        </div>

        <div className="w-48 h-72 md:w-56 md:h-80 lg:w-64 lg:h-96 rounded-[120px] overflow-hidden border border-white">
          <img src="/flower.jpg" className="w-full h-full object-cover" />
        </div>

      </div>

      {/* RIGHT (Text) */}
      <div className="max-w-md px-10 md:px-0">

        <h2 className="font-luxury text-2xl md:text-3xl font-semibold mb-4">
          Welcome to Dreamy Daisies
        </h2>

        <p className="text-sm md:text-md text-gray-300 mb-3">
          <strong>Where Every Event Blooms Into a Beautiful Memory</strong>
        </p>

        <p className="text-sm md:text-sm font-bold text-white leading-relaxed ">
          At Dreamy Daisies Convention Hall, we believe that every moment worth celebrating deserves a venue that reflects its significance. Nestled in a prime location with contemporary architecture and elegance, our hall is designed to host your most cherished events.— whether it’s a fairy-tale wedding, a lively birthday bash, an inspiring seminar, or a grand concert.
          Our versatile space, state-of-the-art facilities, and dedicated team make Dreamy Daisies Convention Hall the perfect canvas for your dream occasion. No matter the event, our goal is to make it extraordinary — stylish, seamless, and unforgettable.
        </p>

      </div>

    </div>
  );
}