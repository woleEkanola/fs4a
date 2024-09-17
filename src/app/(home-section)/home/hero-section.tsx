import { Button } from '@/components/ui/button';
import React from 'react';

const Hero = () => {
  return (
    <div
      className="w-full px-12 sm:px2 h-[500px] relative flex flex-col items-start justify-center bg-cover bg-center"
      style={{
        backgroundImage: 'url(/photorealistic-view-african-people-harvesting-vegetables-grains.png)',
      }}
    >
       <div className="absolute top-0 left-0 w-full h-full bg-green-500 opacity-5 z-0"></div>
      <h2 className="text-4xl lg:text-5xl font-extrabold text-white py-2 rounded-md mb-4 lg:max-w-[40%] ">
        Empowering Food Safety Across 
        Africa's Markets
      </h2>
      <p className="text-white mb-6 text-xl lg:text-2xl">
        Promoting Food Safety Culture
        from Farm to Market
      </p>
      <Button className="rounded-lg text-green-500 bg-white ">
        Explore More
      </Button>
    </div>
  );
};

export default Hero;
