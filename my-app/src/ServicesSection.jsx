import React from "react";

const services = [
  {
    title: "Sports Event Coordination",
    img: "/sports.jpg",
    desc: "From professional tournaments to community sports days, we specialize in organizing sports events that leave a lasting impression. Our sports event coordination services are designed to take the stress out of planning and execution, allowing you to focus on the game. We handle everything from securing permits and managing sponsorships to coordinating logistics and promotional activities. Whether you’re hosting a charity run, a corporate team-building event, or a championship tournament, you can trust us to ensure that your event runs smoothly from start to finish.",
  },
  {
    title: "Wedding Planning and Coordination",
    img: "/wedding.jpg",
    desc: "Your wedding day is one of the most important days of your life, and we’re here to ensure that it’s everything you’ve ever dreamed of and more. Our wedding planning and coordination services are designed to take the stress out of planning your special day, allowing you to relax and enjoy the experience. From initial consultations and vendor selection to timeline creation and on-site coordination, we handle every aspect of wedding planning with care and attention to detail. Our team of experienced professionals will work closely with you to bring your vision to life, ensuring that your wedding is a reflection of your love story and a day to remember for a lifetime.",
  },
  {
    title: "Conferences & Workshops",
    img: "/conference2.jpg",
    desc: "Our hall is equipped to host corporate events, motivational talks, educational workshops, and community forums. With full audiovisual support and a distraction-free environment, we help you deliver content that inspires and informs.",
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-[#f5f2ed] py-20">
      <div className="max-w-6xl mx-auto px-16 md:px-6 grid md:grid-cols-3 gap-12">
        
        {services.map((item, index) => (
          <div key={index}>
            
            {/* IMAGE */}
            <div className="w-full h-[420px] overflow-hidden rounded-t-[200px]">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* CONTENT */}
            <div className="mt-6">
              <h3 className="font-luxury text-xl font-serif mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
};

export default ServicesSection;