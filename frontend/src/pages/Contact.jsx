import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets';
import NewsletterBox from '../components/NewsletterBox';


const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'} />

      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[450px] sm:min-[300px]:' src={assets.contact_img} alt="" />
         <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-600'>1234 Market Street, Suite 100<br/>San Francisco, CA 94103</p>
          <p className='font-semibold text-xl text-gray-600'>Phone</p>
          <p className='text-gray-600'>(123) 456-7890</p>
          <p className='font-semibold text-xl text-gray-600'>Email</p>
          <p className='text-gray-600'>contact@ecomforever.com</p>
         </div>
       </div>

        {/* <div className='flex flex-col gap-6 max-w-lg px-4 justify-center mx-auto mb-16'>
          <input type="text" placeholder='Your Name' className='border px-4 py-2 rounded-md focus:outline-none'/>
          <input type="email" placeholder='Your Email' className='border px-4 py-2 rounded-md focus:outline-none'/>
          <input type="text" placeholder='Subject' className='border px-4 py-2 rounded-md focus:outline-none'/>
          <textarea rows={6} placeholder='Your Message' className='border px-4 py-2 rounded-md focus:outline-none resize-none'/>
          <button className='bg-black text-white px-6 py-2 rounded-md w-max hover:bg-gray-800 transition-colors duration-300'>Send Message</button>
        </div> */}
         <NewsletterBox/>
      </div>

  )
}

export default Contact;
