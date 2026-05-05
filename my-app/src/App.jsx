import React from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import DreamySection from './DreamySection'
import OfferSection from './OfferSection'
import ServicesSection from './ServicesSection'
import ServicesSection2 from './ServicesSection2'
import AddOnServices from './AddOnServices'
import PlanningSection from './PlanningSection'
import WhyChooseSection from './WhyChooseSection'
import DreamSection from './DreamSection'
import ContactSection from './ContactSection'
import FooterSection from './Footer'

export default function App() {
  return (
    <div>
      <div className="relative text-white">

{/* BACKGROUND VIDEO (GLOBAL) */}
<video
  autoPlay
  loop
  muted
  className="fixed inset-0 w-full h-full object-cover -z-10"
>
  <source src="/video.mp4" type="video/mp4" />
</video>

{/* DARK OVERLAY */}
<div className="fixed inset-0 bg-black/60 -z-10"></div>

{/* NAVBAR */}
<div className="fixed top-0 left-0 w-full z-50">
  <Navbar />
</div>

{/* PAGE CONTENT */}
<Hero />
</div>
      
      <DreamySection></DreamySection>
      <OfferSection></OfferSection>
      <ServicesSection></ServicesSection>
      <ServicesSection2></ServicesSection2>
      <AddOnServices></AddOnServices>
      <PlanningSection></PlanningSection>
      <WhyChooseSection></WhyChooseSection>
      <DreamSection></DreamSection>
      <ContactSection></ContactSection>
      <footer>
        <FooterSection></FooterSection>
      </footer>
    </div>
  )
}
