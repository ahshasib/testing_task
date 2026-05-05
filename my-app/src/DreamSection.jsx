export default function DreamSection() {
    return (
      <section className="bg-[#1a2141] text-white py-32 px-8 md:px-0">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <div>
            <p className="text-xs tracking-[0.3em] text-[#b68c5a] mb-6 font-bold">
              WHERE EVERY MOMENT BLOOMS
            </p>
  
            <h2 className="font-luxury text-3xl md:text-5xl font-serif font-light mb-10 leading-tight">
              Let’s Dream Together
            </h2>
  
            <div className="grid md:grid-cols-2 gap-10 text-sm text-gray-200">
              
              <div>
                <h4 className="font-luxury font-semibold mb-3 text-white">
                  How to Pick Your Own
                </h4>
                <p className="leading-relaxed">
                  <span className="font-semibold">
                    Book a tour or consultation today
                  </span>{" "}
                  and let’s start turning your vision into reality.
                </p>
              </div>
  
              <div>
                <p className="leading-relaxed">
                  At Dreamy Daisies, we believe that every celebration has a soul.
                  It’s about bringing people together, cherishing important
                  moments, and expressing who you are.
                </p>
              </div>
  
            </div>
          </div>
  
          {/* RIGHT IMAGES + BUTTON */}
          <div className="relative flex items-center justify-between">
            
            {/* TOP IMAGE */}
            <div className="
              absolute -top-10 md:-top-14 right-8 md:right-12 
              w-36 md:w-52 h-56 md:h-80 
              rounded-full overflow-hidden border-2 border-white
            ">
              <img
                src="food.jpg"
                className="w-full h-full object-cover"
              />
            </div>
  
            {/* BOTTOM IMAGE */}
            <div className="
              w-36 md:w-52 h-56 md:h-80 
              rounded-full overflow-hidden border-2 border-white
            ">
              <img
                src="fire.jpg"
                className="w-full h-full object-cover"
              />
            </div>
  
            {/* BUTTON */}
            <div className="absolute -bottom-10 right-10 md:right-16">
              <button className="px-6 md:px-8 py-3 md:py-4 border-2 border-[#b68c5a] text-[#b68c5a] tracking-widest text-xs bg-white/90 hover:bg-white transition font-bold">
                SEE NAVIGATION
              </button>
            </div>
  
          </div>
  
        </div>
      </section>
    );
  }