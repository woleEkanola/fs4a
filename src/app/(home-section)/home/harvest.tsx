
import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const Harvest = () => {
  return (
    <div
      className="w-full h-[350px] relative flex flex-col justify-center items-center bg-cover bg-center px-4 md:px-8"
      style={{
        backgroundImage: 'url(/herofs4a.jpg)',
        backgroundRepeat: 'no-repeat',
      }}
    >
        <div className="absolute top-0 left-0 w-full h-full bg-green-500 opacity-5 z-0"></div>
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-6 w-full">
        <Image 
          src="/harvest (1).png"
          alt="Harvest Image"
          width={80}
          height={10}
          className="w-20 h-20"
        />

        <div className="text-center md:text-left">
          <h2 className="text-3xl md:max-w-[60%] font-bold text-white leading-tight">
            Transforming Africa's Food 
            Sector with Safety and Trust
          </h2>
          <p className="text-white text-lg">
            Cultivating a Safer Food Future for Africa
          </p>
        </div>
        <div className="w-full md:w-auto flex justify-center">
          <Button className="rounded-lg text-green-500 bg-white px-6  mt-9 w-full md:w-fit max-w-28">
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Harvest;
