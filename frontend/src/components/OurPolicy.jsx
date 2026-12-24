import React from 'react'
import exchange_icon from '../assets/exchange_icon.png'
import quality_icon from '../assets/quality_icon.png'
import support_img from '../assets/support_img.png'



const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-am md:text-base text-gray-700'>
      <div>
        <img src={exchange_icon} className='w-12 m-auto mb-5' alt="" />
        <p className='font-semibold'>Easy Returns</p>
        <p className='text-gray-500'>Hassle-free returns within 30 days</p>
        </div>
        <div>
        <img src={quality_icon} className='w-12 m-auto mb-5' alt="" />
        <p className='font-semibold'>Quality Guarantee</p>
        <p className='text-gray-500'>We stand by our products with a 100% satisfaction guarantee</p>
        </div>
        <div>
        <img src={support_img} className='w-12 m-auto mb-5' alt="" />
        <p className='font-semibold'>Customer Support</p>
        <p className='text-gray-500'>24/7 support for all your shopping needs</p>
        </div>

    </div>
  )
}

export default OurPolicy
