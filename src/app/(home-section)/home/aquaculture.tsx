import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const HeroConvention = () => {
  return (
    <div className="bg-[#f4f5f0] py-10 px-5 lg:px-24">
      <div className=" mx-auto flex flex-col md:flex-row items-start ">
      
        <div className="md:w-1/2">
          <Image
            src="/catfish-aquaculture.jpg"
            alt="Aquaculture System"
            width={400}
            height={350}
            className="rounded-lg"
          />
        </div>
        <div className="md:w-1/2 ">
          <div className="flex items-center space-x-4">
            <Image
              src="/fish 1.png"
              alt="Icon"
              width={25}
              height={25}
            />
             <div className="border-l-2 border-green-500 h-10 mx-6"></div>
            <h1 className="text-xl font-bold text-green-700 max-w-72">
              Conventional Aquaculture Value Chain
            </h1>
          </div>
          <p className="leading-8 text-gray-800 mt-11">
            The conventional aquaculture value chain includes practices such as raising fish in earthen ponds, 
            concrete tanks, or collapsible tanks in a stagnant state. Fresh water is often replaced in the tanks 
            every two to three days with the wastewater (effluent) released into the environment. Harvested catfish 
            are commonly dried using a smoking kiln or open fire system. The choice of smoking methods affects the 
            levels of polycyclic aromatic hydrocarbons (PAHs) in the final product, making it essential to monitor 
            and control PAHs levels.
          </p>
          <Link href={"https://aglobedc.org/fs4africa/"}>
          <Button className="rounded-lg my-4 text-white bg-green-500 md:w-32">Learn More</Button>
        </Link>
        </div>
      </div>
    </div>
  );
}

export default HeroConvention;
