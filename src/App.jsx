import React, { useEffect } from 'react'
import Navbar from './components/ui/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import TechStack from './components/sections/TechStack'
import Portfolio from './components/sections/Portfolio'
import Process from './components/sections/Process'
import WhyUs from './components/sections/WhyUs'
import Testimonials from './components/sections/Testimonials'
import Founder from './components/sections/Founder'
import Contact from './components/sections/Contact'
import Footer from './components/ui/Footer'
import WhatsAppButton from './components/ui/WhatsAppButton'

function App() {
  return (
    <div className="relative min-h-screen bg-dark overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <TechStack />
        <Portfolio />
        <Process />
        <WhyUs />
        <Testimonials />
        <Founder />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
