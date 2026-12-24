import React from 'react'
import { assets } from '../assets/assets';
import Title from '../components/Title';
import NewsletterBox from '../components/NewsletterBox';


function About() {
  return (
    <div>
      <div className='text-3xl text-center pt-8 border-t font-semibold'>
        <Title text1={'ABOUT'} text2={'US'} />

      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px] sm:min-[300px]:' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, veniam nesciunt! Aliquam architecto nostrum, voluptas impedit et, totam quo recusandae magnam earum consectetur doloribus libero praesentium tenetur? Dicta, omnis? Voluptas?</p>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsam eaque, minima saepe esse dignissimos iure temporibus cumque, nulla vel facilis dolor culpa, necessitatibus laudantium recusandae quod reprehenderit accusantium eius impedit.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission is to provide the best shopping experience for our customers. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nisi, ex.</p>
        </div>

      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-gray-700 mb-16'>
        <div className='flex flex-col items-center gap-4 px-4'>
          <b>Quality Assurance:</b>
          <p>Every product is thoroughly tested for quality and durability before shipping.</p>
        </div>
        <div className='flex flex-col items-center gap-4 px-4'>
          <b>Fast Delivery:</b>
          <p>We offer fast and reliable delivery options to get your products to you quickly.</p>
        </div>
        <div className='flex flex-col items-center gap-4 px-4'>
          <b>24/7 Customer Support:</b>
          <p>Our dedicated support team is available around the clock to assist you with any queries.</p>
        </div>

      </div>
    <NewsletterBox/>

    </div>
  );
}

export default About;
