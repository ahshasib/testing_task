import React from 'react'
import HeroBottom from './HeroBottom'

const Hero = () => {
  return (
    <div className="pt-2">

    {/* HERO TOP */}
    <div className="min-h-screen flex items-center justify-center px-5 lg:px-10">

      <div className="relative w-full max-w-6xl flex flex-col lg:flex-row items-center justify-between gap-10">

        {/* LEFT TEXT */}
        <div className="w-full lg:flex-1 text-left ml-10 md:ml-0">
          <p className="text-xs tracking-[3px] text-[#cbb89d] mb-3 font-bold">
            WHERE DREAMS BLOSSOM INTO REALITY
          </p>

          <h1 className="font-luxury text-4xl md:text-6xl lg:text-7xl font-light leading-tight">
  Dreamy Daisies 
  <br className="hidden md:block" />
  Event 
  <br />
  Management
</h1>

          <button className="mt-6 lg:mt-8 px-6 lg:px-8 py-3 lg:py-4 bg-[#cbb89d] text-black font-bold hover:bg-white transition">
            PLAN A VISIT
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:flex-1 flex justify-center mt-6 lg:mt-0">
          <div className="relative">

            {/* ANGLED BAR */}
            <div className="absolute w-[600px] lg:w-[700px] h-[2px] bg-white -rotate-45 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"></div>

            {/* IMAGE */}
            <div className="w-72 h-48 md:w-80 md:h-56 lg:w-96 lg:h-64 rounded-[120px] overflow-hidden border border-white relative z-10">
              <img src="/event.jpg" className="w-full h-full object-cover" />
            </div>

          </div>
        </div>

      </div>
    </div>

    {/* HERO BOTTOM */}
    <div className="flex justify-center mt-[-60px] lg:mt-[-76px]">
      <HeroBottom />
    </div>

  </div>
  )
}

export default Hero