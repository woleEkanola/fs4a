
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const HeroPage = () => {
  return (
    <div className="hero flex flex-col md:flex-row w-full py-6 min-h-[70vh] items-center justify-center  ">

      <div className="flex-1 w-full md:w-[45%] md:h[25%] h-96 relative">
        <Image
          src="/fs4anew.jpg"
          alt="Aquaponics"
          layout="fill"
          objectFit="cover"
          className=""
        />
      </div>
      <div className="flex-1 w-full h-96 bg-[#f4f5f0] p-4 py-10 lg:p-10 flex flex-col justify-center text-start">
        <p className="text-green-500 text-sm font-semibold ">USE CASE (UC) 3</p>
        <h1 className="text-green-900 text-xl md:text-2xl font-bold leading-tight mb-4">
          Aquaponics (Fish) Value Chain
        </h1>
        <p className="max-w-[83%]">
          Aquaponics is a sustainable farming method that combines aquaculture (raising fish)
          with hydroponics (growing plants in nutrient solution). In this system, fish waste
          provides essential nutrients for plants, which in turn help filter and purify the
          water, creating a closed-loop, symbiotic environment. The process reduces the need
          for chemical fertilizers and minimizes water usage compared to traditional farming
          methods. Aquaponics can be practiced on various scales, from small home systems to
          large commercial operations, offering a sustainable way to produce food in urban
          and rural settings.
        </p>
        <Link href={"https://aglobedc.org/fs4africa/"}>
          <Button className="rounded-lg my-4 text-white bg-green-500 md:w-32">Learn More</Button>
        </Link>
      </div>


    </div>
  );
};

export default HeroPage;

