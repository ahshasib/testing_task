

export default function WhyChooseSection() {
  return (
    <section
      className="relative bg-fixed bg-center bg-cover text-white"
      style={{
        backgroundImage:
          "url('/hall.jpg')", // replace with your image
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
        
        {/* Top Label */}
        <p className="tracking-widest text-sm text-[#b68c5a] font-bold mb-4">
          FEATURES
        </p>

        {/* Heading */}
        <h2 className="font-luxury text-4xl md:text-6xl font-serif mb-6">
          Why Choose Dreamy Daisies?
        </h2>

        {/* Subtitle */}
        <p className="max-w-4xl mx-auto text-gray-300 mb-16">
          We believe premium experiences shouldn’t come with premium stress.
          Our packages are competitively priced with no hidden charges.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 text-left">
          
          {/* Item 1 */}
          <div className="space-y-4 px-5">
            <img src="Flower-Shop-4.png" alt="" />
            <h3 className="font-semibold text-lg">
              Flexible Venue for All Occasions
            </h3>
            <p className="text-white text-sm leading-relaxed">
              From small intimate events to large-scale productions, we offer
              flexible packages and setups to accommodate different guest
              counts, themes, and budgets.
            </p>
          </div>

          {/* Item 2 */}
          <div className="space-y-4 px-5">
          <img src="Flower-Shop-5.png" alt="" />
            <h3 className="font-semibold text-lg">Modern Facilities</h3>
            <p className="text-white text-sm leading-relaxed">
              Our air-conditioned hall includes ample parking, clean restrooms,
              changing rooms, soundproofing, mood lighting, security cameras,
              and more.
            </p>
          </div>

          {/* Item 3 */}
          <div className="space-y-4 px-5">
          <img src="Flower-Shop-6.png" alt="" />
            <h3 className="font-semibold text-lg">Convenient Location</h3>
            <p className="text-white text-sm leading-relaxed">
              Easily accessible with nearby public transport and major roads,
              making it easier for your guests to attend events on time.
            </p>
          </div>

          {/* Item 4 */}
          <div className="space-y-4 px-5">
          <img src="Flower-Shop-7.png" alt="" />
            <h3 className="font-semibold text-lg">
              Tailored Décor & Setup
            </h3>
            <p className="text-white text-sm leading-relaxed">
              Whether it's a themed wedding or a minimalist seminar, we customize
              everything — stage, lighting, seating, and décor to match your
              vision.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}