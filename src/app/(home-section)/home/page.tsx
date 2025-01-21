"use client"

import React, { useEffect, useState } from 'react'
import Navbar from "@/app/(home-section)/home/navbar";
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
import { useRouter } from 'next/navigation';

const page = () => {
  const [productSlug, setProductSlug] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;

    if (hash) {
      setProductSlug(hash.substring(1));
      router.push(`home/${hash.substring(1)}`);
    }
  }, []);

  return (
    <div className='w-screen min-h-screen overflow-hidden '>
      <NavSection/>
      <Navbar/>
      {productSlug && <div className="fixed bottom-16 right-4 z-30">
      <a href={`home/${productSlug}`} className="bg-[#069249] hover:bg-[#046F38] text-white font-bold py-2 px-4 rounded flex items-center gap-1">
        <span>Next</span>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M3 8.689c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 0 1 0 1.954l-7.108 4.061A1.125 1.125 0 0 1 3 16.811V8.69ZM12.75 8.689c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 0 1 0 1.954l-7.108 4.061a1.125 1.125 0 0 1-1.683-.977V8.69Z" />
</svg>

      </a>
    </div>}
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