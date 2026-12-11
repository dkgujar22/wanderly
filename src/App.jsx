import { useState } from 'react';
import './App.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import Tours from './components/Tours';
import TourssecondComp from './components/TourssecondComp';
import Pricing from './components/Pricing';
import Reviews from './components/Reviews';
import Footer from './components/Footer';

function App() {
  

  return (
    <>
     
      <Navbar/>
      <section id='#'>
         <Hero/>
      </section>
      
      <section id='destinations' className='pt-5'>
            <Destinations/>  
      </section>
      <section id='tours' className='pt-10'>
        <Tours/>
        <TourssecondComp/>
      </section>
      <section id='pricings' className='pt-10'>
        <Pricing/>

      </section>
      <section id='reviews' className='pt-10'>
        <Reviews/>
      </section>
      <Footer/>
      
    </>
  )
}

export default App
