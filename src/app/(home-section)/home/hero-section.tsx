import { Button } from '@/components/ui/button';
import React from 'react';
import heroImg from "@/assets/imgs/herofs4a.jpg"
import Link from 'next/link';

const Hero = () => {
  return (
    <div
      className="w-full px-12 bg-top h-[500px] relative flex flex-col items-start justify-center bg-cover "
      style={{
        backgroundImage: `url(/new-hero.jpg)`,
        backgroundPositionY: "center"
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
      <Link className='z-10' href={"https://foodsafety4africa.eu/"}>
          <Button className="z-10 rounded-lg text-white bg-green-500 hover:bg-green-600 md:w-32">Learn More</Button>
        </Link>
    </div>
  );
};

export default Hero;
