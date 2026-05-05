import React from "react";

const DreamySection = () => {
  return (
    <section id="services" className="relative bg-[#f5f2ed] py-16 lg:py-20 overflow-hidden">

      {/* LEFT FLOWER */}
      <img
        src="/flower-left.png"
        alt="flower"
        className="absolute left-0 top-0 w-32 sm:w-40 md:w-56 lg:w-96"
      />

      <div className="max-w-7xl mx-auto px-6 
        flex flex-col 
        md:grid md:grid-cols-2 
        gap-10 md:gap-12 lg:gap-[40%] 
        items-center relative z-10">

        {/* LEFT SIDE */}
        <div className="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto md:mx-0">

          {/* Image */}
          <div className="w-full mb-6">
            <img
              src="/kids.jpg"
              alt="event"
              className="rounded-t-full rounded-b-md object-cover w-full h-52 sm:h-60 md:h-64"
            />
          </div>

          {/* Text */}
          <div className="text-gray-700 font-semibold space-y-4 text-sm leading-relaxed text-left">

            <p>
              We’ve hosted a wide range of events — from intimate family
              gatherings to high-profile corporate seminars, from traditional
              weddings to modern concerts.
            </p>

            <p>
              Our hall is adaptable to every style and size, with facilities
              tailored to your unique needs.
            </p>

            <p>
              Our passionate team works with you every step of the way — turning
              your ideas into a magical experience.
            </p>

            <div className="w-full h-[2px] bg-gray-400 mt-4"></div>
          </div>
        </div>

        {/* 🌸 MIDDLE FLOWER (ONLY MOBILE) */}
        <div className="flex justify-center my-6 md:hidden">
          <img
            src="/flower-middle.png"
            alt="flower"
            className="w-52"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="text-left w-full px-10 md:px-0">

          <p className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-3">
            Welcome To Dreamy Daisies
          </p>

          <h2 className="font-luxury text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-serif mb-6">
            Who We Are
          </h2>

          <h4 className="font-semibold mb-4">
            A Place Where Dreams Blossom Into Reality
          </h4>

          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4 font-semibold md:w-[90%]">
            Dreamy Daisies Convention Hall was created to celebrate life’s most
            meaningful moments with beauty and comfort.
          </p>

          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6 font-semibold md:w-[90%]">
            Our name reflects joyful celebration and natural beauty — we want
            your events to flourish with happiness, creativity, and lasting
            impressions.
          </p>

          <button className="bg-black text-white px-6 py-3 sm:px-8 sm:py-4 text-xs tracking-widest">
            WHAT WE OFFER
          </button>
        </div>

      </div>

      {/* 🌸 DESKTOP FLOWER */}
      <img
        src="/flower-middle.png"
        alt="flower"
        className="hidden md:block absolute left-1/2 top-1/2 w-52 md:w-64 lg:w-80 -translate-x-1/2 -translate-y-1/2"
      />

    </section>
  );
};

export default DreamySection;