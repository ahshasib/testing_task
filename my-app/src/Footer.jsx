import React from "react";

const FooterSection = () => {
  return (
    <div className="bg-[#1a2141] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* TOP HEADING */}
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-16">
          Please Call or Visit Us!
        </h2>

        {/* CONTACT INFO */}
        <div className="grid md:grid-cols-3 gap-10 mb-20">
          
          {/* PHONE */}
          <div className="flex items-start gap-4">
            
              <img src="Flower-Shop-8.png" alt="" />
            
            <div>
              <p className="font-semibold">Phone</p>
              <p className="text-white font-semibold">02036 000 248</p>
            </div>
          </div>

          {/* EMAIL */}
          <div className="flex items-start gap-4">
          <img src="Flower-Shop-9.png" alt="" />
            <div>
              <p className="font-semibold">Email</p>
              <p className="text-white font-semibold">
                admin@dreamydaisies.co.uk
              </p>
            </div>
          </div>

          {/* ADDRESS */}
          <div className="flex items-start gap-4">
          <img src="Flower-Shop-10.png" alt="" />
            <div>
              <p className="font-semibold">Address</p>
              <p className="text-white font-semibold">
                Office-5, 129 Mile End Road, London, England E1 4BG
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* LEFT SIDE */}
          <div>
            <h3 className="text-2xl font-serif mb-4">Dreamy Daisies</h3>

            <p className="font-semibold mb-8 leading-relaxed max-w-md">
              At Dreamy Daisies Convention Hall, we don’t just provide space —
              we create experiences. Your event is more than a date on the
              calendar. It’s a chance to bring people together, celebrate life’s
              milestones, and create memories that bloom long after the day is over.
            </p>

            {/* SUBSCRIBE */}
            <div className="space-y-4 max-w-md">
              <input
                type="email"
                placeholder="EMAIL"
                className="w-full bg-white/20 px-4 py-3 outline-none placeholder-gray-300"
              />

              <button className="w-full border border-white py-3 hover:bg-white hover:text-black transition">
                SUBSCRIBE
              </button>
            </div>
          </div>

          {/* RIGHT SIDE MAP */}
          <div className="w-full h-[350px]">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=129+Mile+End+Road+London&output=embed"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FooterSection;