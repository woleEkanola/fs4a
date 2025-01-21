import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
const VegetationConvention = () => {
  return (
         <div className='py-10 px-5 lg:px-24'>
          <div className='max-w-7xl mx-auto flex flex-col md:flex-row items-start space-y-10 md:space-y-0 md:space-x-10'>
          <div className="md:w-2/3">
          <div className="flex items-center space-x-2">
            <Image
              src="/ri_leaf-fill.png"
              alt="Icon"
              width={25}
              height={25}
            />
             <div className="border-l-2 border-green-500 h-10 mx-6"></div>
            <h1 className="text-2xl font-bold text-green-700 max-w-80">
              Conventional Horticulture Vegetable Value Chain
            </h1>
          </div>
          <p className="text-sm leading-6 text-gray-700 mt-4 max-w-96">
          Conventional or traditional horticulture typically 
          relies on soil-based farming methods. In this value chain, 
          the cultivation of vegetables often involves 
          the frequent application of inorganic fertilizers
           and chemical pesticides to enhance growth and protect 
           against pests and diseases. 
          </p>
          <p className="text-sm leading-6 text-gray-700 mt-32 max-w-96">
          These inputs are applied to maximize yield, 
          but they can also have environmental and health impacts. 
          After the vegetables are harvested, they undergo a simple
           processes to prepare them for the market. However, in many cases, 
          there is limited emphasis on food safety
           and maintaining the quality of the produce.
          </p>
        {/* <Button className="bg-[#069249] mt-6  text-white flex justify-center items-center">
         Learn More
       </Button> */}
        </div>
        <div className='flex-col justify-center mt-6 md:mt-16'>
        <Image
              src="/spinach.png"
              alt="Icon"
              width={290}
              height={80}
              className='mb-8'
            />
            <Image
              src="/plantbed.jpg"
              alt="Icon"
              width={370}
              height={90}
              className=' rounded'
            />
        </div>
          </div>
    </div>
  )
}

export default VegetationConvention