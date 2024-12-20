

"use client";
import React from "react";
import Image from "next/image";
import { FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import Link from "next/link";

const NavSection = () => {
  return (
    <div className="bg-[#069249] w-full py-2 px-4  ">
      <div className="flex flex-wrap items-center justify-between">
        
        <div className="flex flex-wrap items-start gap-4">
         
          <div className="flex items-start flex-col">
            <div className="flex items-center gap-1">
              <Image src="/Vector.png" alt="Address Icon" width={12} height={12} />
              <p className="text-white text-xs sm:text-sm">
              1 Asirat Adekunle Street, Obaketu, off Bammeke Road, Shasha, Lagos
              </p>
            </div>
            <div className="flex items-center gap-1">
            <Image src="/Vector.png" alt="Address Icon" width={12} height={12} />
              <p className="text-white text-xs sm:text-sm">
              29, Anjorin Street, Oremeji Bus Stop, Shasha, Alimosho LGA, Lagos
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Image src="/Symbol.png" alt="Email Icon" width={12} height={12} />
            <p className="text-white text-xs sm:text-sm">
            info@aglobedc.org
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Image src="/Vector1.png" alt="Phone Icon" width={12} height={12} />
            <p className="text-white text-xs sm:text-sm">+234 907 035 0805</p>
          </div>
        </div>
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
    </div>
  );
};

export default NavSection;

