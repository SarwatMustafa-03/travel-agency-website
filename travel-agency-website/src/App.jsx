import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TopDestinations from './components/TopDestinations'
import Packages from './components/Packages'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import AboutUs from './components/AboutUs'
import Gallery from './components/Gallery'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'


const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <TopDestinations />
      <Packages />
      <WhyChooseUs />
      <Testimonials />
      <AboutUs />
      <Gallery/>
      <BookingForm/>
      <Footer/>

    </div>
  )
}

export default App