import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from './components/Home'
import Navbar from './components/Navbar'
import ServicesPage from './components/ServicesPage'
import Port from './components/Port'
import HennaTestimonials from './components/HennaTestimonials'
import MehndiContact from './components/MehndiContact'
import MehndiForm from './components/MehndiBookingForm'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <div id="home"><Home /></div>
              <div id="services"><ServicesPage /></div>
              <div id="portfolio"><Port /></div>
              <div id="testimonials"><HennaTestimonials /></div>
              <div id="contact"><MehndiContact /></div>
            </>
          }
        />

        <Route path="/mehndi-form" element={<MehndiForm />} />
      </Routes>
    </>
  )
}

export default App
