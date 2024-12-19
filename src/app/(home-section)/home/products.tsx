
"use client";
import React, { useState } from 'react'
import { ProductItems } from "@/constant/index"
import { Button } from '@/components/ui/button'

const Products = () => {
  const [visibleProducts, setVisibleProducts] = useState(4)

  const handleMoreProduct = () => {
    setVisibleProducts(previsible => previsible + 4)
  }
  return (
    <div className='text-center px-4 sm:px-10 md:px-20 lg:px-40 my-12'>
      <p className='text-green-500 text-sm mb-1 font-bold'>Popular Choices</p>
      <h1 className='text-green-800 font-bold mb-4 text-2xl'>OUR PRODUCTS</h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
        {ProductItems.slice(0, visibleProducts).map((product, index) => (
          <div
            key={index}
            className='rounded-lg p-4 text-green-900 flex flex-col items-center '
          >
            <img
              src={product.image}
              alt={product.name}
              className='h-40 lg:h-80 w-full object-cover p-6 rounded-lg mb-4'
            />
            <h2 className='text-lg font-semibold mb-2'>{product.name}</h2>
            {/* <p className='text-green-500 font-bold mb-2'>{product.price}</p> */}

            <div className='flex justify-center'>
              {product.rate && Array.from({ length: 5 }).map((_, i) => (
                <img
                  key={i}
                  src={product.rate}
                  alt='Star'
                  className={`w-4 h-4 ${i < 5 ? 'opacity-100' : 'opacity-50'}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* <Button className='bg-[#069249] mt-7' onClick={handleMoreProduct}>
          View More Products
        </Button> */}

    </div>
  )
}

export default Products
