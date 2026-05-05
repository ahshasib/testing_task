import React from "react";

export default function PlanningSection() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">

      {/* Fixed Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="font-luxury text-3xl md:text-5xl lg:text-7xl font-serif font-light mb-10 md:mb-16">
          Planning Made Easy
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-6">

          {/* LEFT IMAGE */}
          <div className="w-full flex justify-center md:justify-start">

            <div className="w-full max-w-sm md:max-w-none md:w-[90%] h-[50vh] md:h-[75vh] overflow-hidden rounded-t-[180px] md:rounded-t-[250px]">

              <img
                src="/event2.jpg"
                alt="event"
                className="w-full h-full object-cover"
              />

            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="text-center md:text-left">

            <div className="w-20 md:w-32 h-[2px] bg-[#b68c5a] mb-6 md:mb-10 mx-auto md:mx-0"></div>

            <h3 className="font-luxury text-xl md:text-2xl font-semibold mb-4">
              Our Process
            </h3>

            <ol className="space-y-3 text-gray-800 text-sm md:text-[17px] leading-relaxed text-left px-6 md:px-0">
              <li><strong>1. Consultation – hare your event vision, date, budget, and preferences.</strong></li>
              <li><strong>2.Custom Proposal – We tailor a package based on your needs, with transparent pricing.</strong></li>
              <li><strong>3. Site Visit & Design – Walk through our hall and explore décor and setup options.</strong></li>
              <li><strong>4. Booking Confirmation– Confirm your date with a deposit and start countdown to your special day.</strong></li>
              <li><strong>5. Event Day Management – We handle logistics, so you can focus on celebrating.</strong></li>
            </ol>

            <button className="mt-6 md:mt-8 px-6 md:px-8 py-4 md:py-5 border-2 border-[#b68c5a] text-[#b68c5a] tracking-[0.2em] text-xs md:text-sm hover:bg-[#b68c5a] hover:text-white transition font-bold">
              MAKE A QUERY
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}