import React from "react";

const ContactSection = () => {
  return (
    <section id="contact"
      className="relative min-h-[65vh] bg-fixed bg-center bg-cover flex items-center"
      style={{
        backgroundImage:
          "url(cake.jpg)", 
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 ">
        
        {/* LEFT SIDE */}
        <div className="text-white max-w-lg">
          <p className="tracking-widest text-sm font-bold mb-4 text-[#b68c5a]">CONTACT</p>

          <h1 className="font-luxury text-5xl md:text-7xl font-serif mb-6">
            Get In Touch
          </h1>

          <div className="w-32 h-[1px] bg-white mb-6"></div>

           {/* NEW 2 COLUMN PARAGRAPH */}
  <div className="grid grid-cols-2">
    
    {/* Empty Column */}
    <div></div>

    {/* Text Column */}
    <div>
      <p className="text-gray-300 leading-relaxed mb-6 font-bold">
        Whether it’s love, achievement, tradition, or creativity — we welcome
        every event with open arms and meticulous care. Let’s turn your
        vision into a blooming celebration.
      </p>

      <p className="font-bold">
        Contact us today — and let’s start planning something extraordinary.
      </p>
    </div>
    </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className=" p-8 rounded-md w-full max-w-xl ml-auto mt-10">
          <form className="space-y-6">
            
            <input
              type="text"
              placeholder="NAME"
              className="w-full bg-white/20 text-white placeholder-gray-300 px-4 py-3 outline-none"
            />

            <input
              type="email"
              placeholder="EMAIL ADDRESS"
              className="w-full bg-white/20 text-white placeholder-gray-300 px-4 py-3 outline-none"
            />

            <textarea
              placeholder="MESSAGE"
              rows="4"
              className="w-full bg-white/20 text-white placeholder-gray-300 px-4 py-3 outline-none"
            ></textarea>

            <button
              type="submit"
              className="border text-right border-white text-white px-8 py-3 hover:bg-white hover:text-black transition"
            >
              SUBMIT
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;