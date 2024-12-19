import { Button } from '@/components/ui/button';
import React from 'react';
import heroImg from "@/assets/imgs/herofs4a.jpg"

const Hero = () => {
  return (
    <div
      className="w-full px-12 bg-top h-[500px] relative flex flex-col items-start justify-center bg-cover "
      style={{
        backgroundImage: `url(/fs4a-hero.jpg)`,
        backgroundPositionY: "start"
      }}
    >
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-0"></div>
      {/* <div className="absolute top-0 left-0 w-full h-full bg-green-500 opacity-5 z-0"></div> */}
      <h2 className="z-10 text-4xl lg:text-5xl font-extrabold text-white py-2 rounded-md mb-4 lg:max-w-[40%] ">
        Empowering Food Safety across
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
