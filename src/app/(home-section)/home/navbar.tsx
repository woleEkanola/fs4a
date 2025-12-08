"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState, useRef } from 'react';
import { FaCheck } from 'react-icons/fa';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRefs = useRef<(HTMLDivElement | null)[]>([]);

  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleDropdownToggle = (dropdown: string) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!dropdownRefs.current) return;

      let clickedOutside = true;
      dropdownRefs.current.forEach(ref => {
        if (ref && ref.contains(event.target as Node)) {
          clickedOutside = false;
        }
      });

      if (clickedOutside) {
        setOpenDropdown(null);
      }
    };

    if (openDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown]);

  return (
    <nav className='bg-white px-6 py-3 flex flex-wrap justify-between items-center relative z-10 '>
      
      
      <div className='flex-shrink-0'>
        <img src="/FS4AFRICA_LOGO-small.png" alt="fs4a-Logo" width={120} height={120} />
      </div>
      
      <div className='hidden sm:flex flex-1 justify-center items-center gap-2 text-xs sm:gap-4 md:text-sm md:gap-6 lg:gap-8'>
        <p className='cursor-pointer'>Home</p>
        <p className='text-[#069249] cursor-pointer'>About Us</p>
        
        
        <div className='relative' ref={el => { dropdownRefs.current[0] = el; }}>
          <div 
            className='flex justify-between items-center cursor-pointer' 
            onClick={() => handleDropdownToggle('Products')}
          >
            <p>Products</p>
            <FaCheck className='ml-2' size={10} />
          </div>
          {openDropdown === 'Products' && (
            <div className='absolute flex flex-col gap-2 top-full left-0 mt-2 bg-white shadow-md p-2 rounded'>
              <Link href={"home/catfish-aquaponic"}  className='cursor-pointer py-1 px-2 hover:bg-gray-100'>Catfish-Aquaponic</Link>
              <Link href={"home/catfish-conventional-aquaculture"} className='cursor-pointer py-1 px-2 hover:bg-gray-100'>Catfish-Conventional-Aquaculture</Link>
              <Link href={"home/vegetables-aquaponic"} className='cursor-pointer py-1 px-2 hover:bg-gray-100'>Vegetables-Aquaponic</Link>
              <Link href={"home/vegetables-horticulture"} className='cursor-pointer py-1 px-2 hover:bg-gray-100'>Vegetable-Horticulture</Link>
            </div>
          )}
        </div>
        <div className='relative' ref={el => { dropdownRefs.current[1] = el; }}>
          <div 
            className='flex justify-between items-center cursor-pointer' 
            onClick={() => handleDropdownToggle('Media')}
          >
            <p>Media</p>
            <FaCheck className='ml-2' size={10} />
          </div>
          {openDropdown === 'Media' && (
            <div className='absolute top-full left-0 mt-2 bg-white shadow-md p-2 rounded'>
              <p className='cursor-pointer py-1 px-2 hover:bg-gray-100'>Video</p>
              <p className='cursor-pointer py-1 px-2 hover:bg-gray-100'>Audio</p>
            </div>
          )}
        </div>
        <div className='relative' ref={el => { dropdownRefs.current[2] = el; }}>
          <div 
            className='flex justify-between items-center cursor-pointer' 
            onClick={() => handleDropdownToggle('News & Articles')}
          >
            <p>News & Articles</p>
            <FaCheck className='ml-2' size={10} />
          </div>
          {openDropdown === 'News & Articles' && (
            <div className='absolute top-full left-0 mt-2 bg-white shadow-md p-2 rounded'>
              <p className='cursor-pointer py-1 px-2 hover:bg-gray-100'>Latest News</p>
              <p className='cursor-pointer py-1 px-2 hover:bg-gray-100'>Articles</p>
            </div>
          )}
        </div>
        <p className='cursor-pointer'>Contact Us</p>
      </div>
      <div className='flex sm:hidden w-full justify-between items-center'>
        <button onClick={toggleMobileMenu} className='text-gray-600 text-lg'>
          {isMobileMenuOpen ? '✖' : '☰'}
        </button>
        <div className='flex-shrink-0'>
          <Image 
            src="/cart.png"
            alt='Cart'
            width={15} 
            height={15}
            className='cursor-pointer'
          />
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className='sm:hidden w-full mt-4'>
          <p className='cursor-pointer py-2 border-b'>Home</p>
          <p className='cursor-pointer py-2 border-b'>About Us</p>
          <div className='py-2 border-b'>
            <div className='flex justify-between items-center cursor-pointer' onClick={() => handleDropdownToggle('Products')}>
              <p>Products</p>
              <FaCheck className='ml-2' size={10} />
            </div>
            {openDropdown === 'Products' && (
              <div className='mt-2 pl-4'>
                <p className='cursor-pointer py-1'>Product 1</p>
                <p className='cursor-pointer py-1'>Product 2</p>
                <p className='cursor-pointer py-1'>Product 3</p>
              </div>
            )}
          </div>
          <div className='py-2 border-b'>
            <div className='flex justify-between items-center cursor-pointer' onClick={() => handleDropdownToggle('Media')}>
              <p>Media</p>
              <FaCheck className='ml-2' size={10} />
            </div>
            {openDropdown === 'Media' && (
              <div className='mt-2 pl-4'>
                <p className='cursor-pointer py-1'>Video</p>
                <p className='cursor-pointer py-1'>Audio</p>
              </div>
            )}
          </div>
          <div className='py-2 border-b'>
            <div className='flex justify-between items-center cursor-pointer' onClick={() => handleDropdownToggle('News & Articles')}>
              <p>News & Articles</p>
              <FaCheck className='ml-2' size={10} />
            </div>
            {openDropdown === 'News & Articles' && (
              <div className='mt-2 pl-4'>
                <p className='cursor-pointer py-1'>Latest News</p>
                <p className='cursor-pointer py-1'>Articles</p>
              </div>
            )}
          </div>

          <p className='cursor-pointer py-2 border-b'>Contact Us</p>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
