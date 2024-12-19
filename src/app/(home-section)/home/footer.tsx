

import React from 'react'
import Image from 'next/image'
import { FaCalendarAlt, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Footer = () => {
  return (
    <div className='bg-[#0d3c00] py-8 px-6 md:px-12 lg:px-24'>
      <div className='flex flex-col md:flex-row justify-between gap-8'>
       
        <div className='md:w-1/4'>
          <h2 className='text-2xl text-white font-bold font-manrope'>FS4ALL</h2>
          <p className='text-white max-w-56 mt-5 text-sm'>
          FS4Africa is a European Union Funded project grant agreement No 101136916
          </p>
          <h1 className='text-white mt-7'>Follow Us</h1>
          <div className="flex gap-3 mr-5">
          <Link href="https://www.instagram.com/aglobedc">
        <FaInstagram color="white" size={20}  />

          </Link>
          <Link href="https://www.linkedin.com/company/aglobe-development-center/posts/?feedView=all">
        <FaLinkedinIn color="white" size={20}  />

          </Link>
          <Link href="https://www.x.com/aglobedc">
            <Image src={"/Twitter-X-White-Logo-PNG.png"} className='' alt='x-logo' width={18} height={18} />
          
          </Link>
         
        </div>
        </div>

        <div className='text-white text-sm md:w-1/4'>
          <h1 className='text-white font-bold'>Quick Links</h1>
          <div className='mt-3 space-y-2'>
            <p>About Us</p>
            <p>Products</p>
            <p>Press Releases</p>
            <p>Media</p>
            <p>Checkout</p>
            <p>Contact</p>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className='text-white text-sm md:w-1/4'>
          <h1 className='text-white font-bold'>Newsletter</h1>
          <div className='mt-3 space-y-2'>
            <div>
              <Button className="bg-[#00b074] text-white flex items-center justify-between px-4 py-2 w-full">
                <span>Enter your Email</span>
                <Image 
                  src="/i.fal.png" 
                  alt="Email Icon" 
                  width={16} 
                  height={16} 
                />
              </Button>
            </div>
            <Button className='bg-white text-green-950 w-full py-2'>SUBSCRIBE NOW</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer;
