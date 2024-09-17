

"use client";
import React from "react";
import Image from "next/image";
import { FaFacebook, FaLinkedinIn } from 'react-icons/fa';

const NavSection = () => {
  return (
    <div className="bg-[#069249] w-full py-2 px-4  ">
      <div className="flex flex-wrap items-center justify-between">
        
        <div className="flex flex-wrap items-center gap-4">
         
          <div className="flex items-center gap-2">
            <Image src="/Vector.png" alt="Address Icon" width={12} height={12} />
            <p className="text-white text-xs sm:text-sm">
              No.28 Church Cres St, North Labone, Accra, Ghana
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Image src="/Symbol.png" alt="Email Icon" width={12} height={12} />
            <p className="text-white text-xs sm:text-sm">
              sales@omnifert.com
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Image src="/Vector1.png" alt="Phone Icon" width={12} height={12} />
            <p className="text-white text-xs sm:text-sm">+233 302 767 400</p>
          </div>
        </div>
        <div className="flex gap-3 mr-5">
        <FaFacebook  color="white" />
        <FaLinkedinIn color="white" />
         
        </div>
      </div>
    </div>
  );
};

export default NavSection;

