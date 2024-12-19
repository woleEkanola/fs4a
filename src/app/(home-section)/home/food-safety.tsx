
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const HeroContainer = () => {
  return (
    <div className="flex flex-col md:flex-row items-center md:items-stretch h-auto md:h-[500px] px-4  py-8 md:py-0">
      <div className="w-full md:w-1/2 h-full flex justify-center items-center  md:mb-0">
        <Image
          src="/foodsafety.jpg"
          alt="Plant Growing"
          width={400}
          height={400}
          className="rounded-md "
        />
      </div>
      <div className="hidden md:block border-r-2 border-green-500 h-28 px-4 mt-20" />
      <div className="w-full md:w-1/2 p-3 flex flex-col justify-center">
        <p className="text-green-500 text-sm font-semibold mb-2">About FS4Africa</p>
        <h1 className="text-green-900 text-xl md:text-2xl font-bold leading-tight mb-4 max-w-[76%]">
          Promote food safety culture, market
          access & traceability in the (in)
          formal sector in Africa
        </h1>
        <p className="text-sm  md:text-base leading-relaxed mb-6" >
          By focusing on innovation, research, and international collaboration, the
          initiative aims to reduce health and economic burdens on society while
          unlocking trade opportunities for micro-, small- and medium-sized
          entrepreneurs along the entire food supply chain, including local
          processors, street vendors and policymakers. These objectives will be achieved
          through establishment of Use Cases (UC):
        </p>
        <Link href={"https://foodsafety4africa.eu/"}>
          <Button className="rounded-lg text-white bg-green-500 md:w-32">Learn More</Button>
        </Link>
      </div>
    </div>
  );
};

export default HeroContainer;
