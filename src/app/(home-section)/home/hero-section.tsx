import { Button } from '@/components/ui/button';
import React from 'react';
import heroImg from "@/assets/imgs/herofs4a.jpg"

const Hero = () => {
  return (
    <div
      className="w-full px-12 sm:px2 h-[500px] relative flex flex-col items-start justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(https://res-console.cloudinary.com/dws9ykgky/thumbnails/v1/image/upload/v1730895082/YmV6N3V1aGk0anU2Mnk0aGZpd28=/drilldown)`,
      }}
    >
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-0"></div>
       {/* <div className="absolute top-0 left-0 w-full h-full bg-green-500 opacity-5 z-0"></div> */}
      <h2 className="z-10 text-4xl lg:text-5xl font-extrabold text-white py-2 rounded-md mb-4 lg:max-w-[40%] ">
        Empowering Food Safety Across 
        Africa's Markets
      </h2>
      <p className="z-10 text-white mb-6 text-xl lg:text-2xl">
        Promoting Food Safety Culture
        from Farm to Market
      </p>
      <Button className="z-10 rounded-lg text-green-500 bg-white ">
        Explore More
      </Button>
    </div>
  );
};

export default Hero;
