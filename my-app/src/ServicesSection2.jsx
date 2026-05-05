import React from 'react'
const services = [
    {
      title: "Concerts & Recitals",
      subtitle: "Turn Up the Volume, Light Up the Night",
      desc: "Looking for a stage to showcase talent? Our venue is ideal for musical concerts, dance recitals, fashion shows, and talent nights.",
      img: "/img1.jpg",
    },
    {
      title: "Sports Events",
      subtitle: "Celebrate the Spirit of Sports",
      desc: "Host award nights, or post-game banquets in a hall that celebrates athletic achievements.",
      img: "/img2.jpg",
    },
    {
      title: "Photography & Videography",
      subtitle: "Capture Every Moment in Cinematic Style",
      desc: "We offer in-house and partner services for professional photography and videography.",
      img: "/img3.jpg",
    },
  ];
  

const ServicesSection2 = () => {
  return (
    <section className="relative isolate bg-[#f5f2ed] py-20 px-10 overflow-hidden">
      
    {/* Flower background */}
    <img src="/flower2.png" alt="flower" className="absolute left-0 top-0 w-[280px] pointer-events-none -z-10" />

    <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 z-10">
      {services.map((item, index) => (
        <div key={index} className="max-w-sm">
          
          {/* Image */}
          <div className="w-full h-[500px] overflow-hidden rounded-t-[200px] ">
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text */}
          <h3 className="font-luxury mt-6 text-xl font-semibold">
            {item.title}
          </h3>

          <p className="text-sm font-semibold text-gray-700 mt-2">
            {item.subtitle}
          </p>

          <p className="text-sm text-gray-600 mt-2 leading-relaxed">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
    {/* for mobile */}
   
  </section>
  )
}

export default ServicesSection2