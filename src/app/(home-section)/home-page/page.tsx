import React from 'react'

import Navbar from "@/app/(home-section)/home-page/navbar";
import HeroSection from './hero-section';
import HeroContainer from './food-safety';
import HeroPage from './aquaponics';
import Products from './products';
import HeroConvention from './aquaculture';
import HeroVegetation from './vegetation-page';
import VegetationConvention from './horticulture';
import NavSection from './navbar-section';
import Harvest from './harvest';
import Footer from './footer';

const page = () => {
  return (
    <div className='w-screen min-h-screen overflow-hidden '>
      <NavSection/>
      <Navbar/>
      <HeroSection/>
      <HeroContainer/>
      <HeroPage/>
      <Products/>
      <HeroConvention/>
      <HeroVegetation/>
      <VegetationConvention/>
      <Harvest/>
      <Footer/>
    </div>
  )
}

export default page