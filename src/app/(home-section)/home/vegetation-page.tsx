
import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const HeroVegetation = () => {
  return (
    <div className="py-10 px-5 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start space-y-10 md:space-y-0 md:space-x-10">
      <div className="md:w-1/3 flex justify-center">
          <Image
            src="/vegetable-aqua.jpg"
            alt="Aquaponics"
            width={400}
            height={400}
            objectFit="cover"
            className="rounded-lg shadow-lg w-full max-w-2xl"
            />
        </div>
        <div className="md:w-2/3">
          <div className="flex items-center space-x-2">
            <Image
              src="/ri_leaf-fill.png"
              alt="Icon"
              width={25}
              height={25}
            />
            <div className="border-l-2 border-green-500 h-5 mx-6"></div>
            <h1 className="text-2xl font-bold text-green-700">
              Aquaponics Vegetable Value Chain
            </h1>
          </div>
          <p className="leading-6 text-gray-800 mt-4">
            Plants grown in aquaponics systems, or in the hydroponic
            component of these systems, primarily obtain their essential
            nutrients from fish wastewater, which acts as a natural fertilizer.
            Although this approach reduces the need for chemical fertilizers,
            supplemental micronutrients, such as iron, are often required to
            ensure optimal plant health and growth.
          </p>
          <p className="leading-6 text-gray-800 mt-1">
            These micronutrients support specific physiological functions
            that may not be adequately provided by the fish wastewater alone.
            All other micro- and macronutrients necessary for plant growth are
            generally supplied through the fish effluent, including those
            produced via the nitrification process.
          </p>
          <div className="flex justify-start">
            <Link href={"https://aglobedc.org/incitis-food/"}>
              <Button className="bg-[#069249] mt-6  text-white flex justify-center items-center">
                Learn More
              </Button>
            </Link>
            
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default HeroVegetation;
