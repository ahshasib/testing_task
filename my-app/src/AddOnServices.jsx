import React from "react";

const services = [
  "Catering (Multi-cuisine options)",
  "Themed décor and stage props",
  "Event host / Emcee",
  "DJ and live music booking",
  "Valet and security services",
  "Custom invitation design",
  "Live event streaming",
];

export default function AddOnServices() {
  return (
    <div className="bg-[#f4f1ec]">

      <section className="relative py-16 lg:py-20 overflow-hidden max-w-6xl mx-auto px-10 md:px-6">

        {/* FLEX WRAPPER (responsive) */}
        <div className="flex flex-col lg:block">

          {/* TEXT SECTION */}
          <div className="relative z-10">

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-black mb-6 lg:mb-8">
              Add-On Services
            </h2>

            {/* Description */}
            <p className="text-gray-700 mb-6 text-base md:text-lg">
              To make your event even more special, we offer the following optional services:
            </p>

            {/* List */}
            <ul className="space-y-4">
              {services.map((item, index) => (
                <li key={index} className="flex items-start gap-3 font-semibold">

                  <span className="text-green-500 text-lg">✅</span>

                  <span className="text-gray-800 text-sm md:text-[16px]">
                    {item}
                  </span>

                </li>
              ))}
            </ul>

          </div>

          {/* 🌸 FLOWER (desktop absolute, mobile bottom) */}

          {/* Desktop */}
          <img
            src="/flower3.png"
            alt="flower"
            className="hidden lg:block absolute right-0 top-10 w-[350px] pointer-events-none"
          />

          {/* Mobile */}
          <div className="block lg:hidden flex justify-center mt-10">
            <img
              src="/flower3.png"
              alt="flower"
              className="w-xl opacity-90"
            />
          </div>

        </div>

      </section>
    </div>
  );
}