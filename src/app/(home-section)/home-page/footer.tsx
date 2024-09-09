// import React from 'react'
// import Image from 'next/image'
// import { FaCalendarAlt } from "react-icons/fa";
// import { Button } from '@/components/ui/button';
// const footer = () => {
//   return (
//     <div className='bg-[#0d3c00] py-10 px-24'>
//         <div className='flex justify-between'>
//         <div>
//         <Image 
//           src="/Link.png"
//           alt='Logo'
//           width={90}
//           height={60}
//           className='object-contain '
//         /> 
//         <p className='text-white max-w-56 mt-5 text-sm'>FS4Africa is a wholly owned indigenous
//              Nigeria company focusing on improving 
//              the food safety  production of Africa</p>
//              <h1 className='text-white mt-7'>Follow Us</h1>
//              <div className='flex gap-3 mt-3'>
//              <Image src="/Symbol2.png" 
//              alt="" 
//              width={8} 
//              height={6} 
//              className=''
//              />
//              <Image src="/Symbol3.png"
//               alt="" 
//               width={8} 
//              height={6} 
//               />
//              </div>
//         </div>
//         <div className='text-white text-sm '>
//             <h1 className='text-white font-bold'>Quick Links</h1>
//             <div className='mt-3'>
//             <p>About Us</p>
//             <p>Products</p>
//             <p>Press Releases</p>
//             <p>Media</p>
//             <p>Checkout</p>
//             <p>Contact</p>
//             </div>
           
     
//         </div>
//         <div className='text-white text-sm leading-6 '>
//             <h1 className='text-white font-bold'>Latest Posts</h1>
//             <div className='mt-3'>
//             <p className='max-w-40'>Press Statement OmniFert</p>
//             <div className='flex'>
//             <FaCalendarAlt  className=' mt-1'/>
//             <p> September 23, 2023</p>
//             </div>
//             <p className='max-w-44'>Omnifert Press Release
//              Farmers Day 2017</p>
//              <div className='flex'>
//             <FaCalendarAlt  className=' mt-1'/>
//             <p> September 23, 2023</p>
//             </div>
//             <p className='max-w-28'>Agriculture and Government</p>
//             <div className='flex'>
//             <FaCalendarAlt  className=' mt-1'/>
//             <p> September 23, 2023</p>
//             </div>
//             </div>
//         </div>
//         <div className='text-white text-sm '>
//             <h1 className='text-white font-bold'>Newsletter</h1>
//             <div className='mt-3'>
//                 <div className=' flex flex-col gap-2'>
//                 <div>
//             <Button className="bg-[#00b074] text-white flex items-center px-7 gap-4 py-2">
//             <span className="ml-2">Enter your Email</span>
//            <Image 
//          src="/i.fal.png" 
//       alt="Email Symbol" 
//       width={16} // Increased the size to match the button better
//       height={16}
//     />
  
//   </Button>
// </div>

                
//                 <Button className='bg-white text-green-950'>SUBCRIBE NOW</Button>
//                 </div>
          
//             </div>
           
     
//         </div>
//         </div>
        
//     </div>
//   )
// }

// export default footer

import React from 'react'
import Image from 'next/image'
import { FaCalendarAlt } from "react-icons/fa";
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <div className='bg-[#0d3c00] py-8 px-6 md:px-12 lg:px-24'>
      <div className='flex flex-col md:flex-row justify-between gap-8'>
        {/* Logo Section */}
        <div className='md:w-1/4'>
          <Image 
            src="/Link.png"
            alt='Logo'
            width={90}
            height={60}
            className='object-contain '
          />
          <p className='text-white max-w-56 mt-5 text-sm'>
            FS4Africa is a wholly owned indigenous Nigeria company focusing on improving the food safety production of Africa.
          </p>
          <h1 className='text-white mt-7'>Follow Us</h1>
          <div className='flex gap-3 mt-3'>
            <Image src="/Symbol2.png" 
              alt="Symbol 2" 
              width={8} 
              height={8} 
            />
            <Image src="/Symbol3.png"
              alt="Symbol 3" 
              width={8} 
              height={8} 
            />
          </div>
        </div>

        {/* Quick Links Section */}
        <div className='text-white text-sm md:w-1/4'>
          <h1 className='text-white font-bold'>Quick Links</h1>
          <div className='mt-3 space-y-2'>
            <p>About Us</p>
            <p>Products</p>
            <p>Press Releases</p>
            <p>Media</p>
            <p>Checkout</p>
            <p>Contact</p>
          </div>
        </div>

        {/* Latest Posts Section */}
        <div className='text-white text-sm leading-6 md:w-1/4'>
          <h1 className='text-white font-bold'>Latest Posts</h1>
          <div className='mt-3 space-y-4'>
            <div>
              <p className='max-w-40'>Press Statement OmniFert</p>
              <div className='flex items-center'>
                <FaCalendarAlt className='mt-1' />
                <p className='ml-2'>September 23, 2023</p>
              </div>
            </div>
            <div>
              <p className='max-w-44'>Omnifert Press Release Farmers Day 2017</p>
              <div className='flex items-center'>
                <FaCalendarAlt className='mt-1' />
                <p className='ml-2'>September 23, 2023</p>
              </div>
            </div>
            <div>
              <p className='max-w-28'>Agriculture and Government</p>
              <div className='flex items-center'>
                <FaCalendarAlt className='mt-1' />
                <p className='ml-2'>September 23, 2023</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className='text-white text-sm md:w-1/4'>
          <h1 className='text-white font-bold'>Newsletter</h1>
          <div className='mt-3 space-y-2'>
            <div>
              <Button className="bg-[#00b074] text-white flex items-center justify-between px-4 py-2 w-full">
                <span>Enter your Email</span>
                <Image 
                  src="/i.fal.png" 
                  alt="Email Icon" 
                  width={16} 
                  height={16} 
                />
              </Button>
            </div>
            <Button className='bg-white text-green-950 w-full py-2'>SUBSCRIBE NOW</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer;
