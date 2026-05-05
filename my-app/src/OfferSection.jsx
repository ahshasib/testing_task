import React from "react";

const OfferSection = () => {
  return (
    <section className="bg-[#f5f2ed] py-16 lg:pb-20">

      <div className="max-w-6xl mx-auto px-6 
        flex flex-col 
        md:grid md:grid-cols-2 
        items-center gap-10 md:gap-12">

        {/* LEFT IMAGE */}
        <div className="flex justify-center md:justify-start w-full">
          <div className="
                           w-[350px] sm:h-[490px]
                          md:w-[360px] md:h-[520px] 
                          lg:w-[500px] lg:h-[700px] 
                          overflow-hidden rounded-[999px]">

            <img
              src="/conference.jpg"
              alt="conference"
              className="w-full h-full object-cover grayscale hover:scale-105 transition duration-500"
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="w-full max-w-xl text-left px-10 md:px-0">

          <p className="text-xs tracking-[0.2em] text-[#a8743b] uppercase mb-3 font-bold">
            We Deliver
          </p>

          <h2 className="font-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-6 md:mb-8">
            What We Offer
          </h2>

          <h4 className="font-semibold text-gray-700 mb-4 text-sm">
            Celebrate Every Occasion With Style and Ease
          </h4>

          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            At Dreamy Daisies Convention Hall, we host a wide variety of events
            with elegance, flexibility, and flawless execution.
          </p>

          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            Whether you're planning an intimate gathering or a large-scale
            celebration, our venue adapts to your needs — offering stunning
            ambiance, reliable support, and customizable packages.
          </p>

          <button className="border-2 border-[#a8743b] text-[#a8743b] 
                             px-6 py-3 sm:px-8 sm:py-4 lg:px-10 lg:py-6 
                             text-xs tracking-widest 
                             hover:bg-[#a8743b] hover:text-white 
                             transition font-bold">
            GET STARTED
          </button>

        </div>

      </div>

    </section>
  );
};

export default OfferSection;