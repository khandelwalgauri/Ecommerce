import React from 'react'
import hero_img from '../assets/hero_img.png'
import { Link } from 'react-router-dom'


const Hero = () => {
  return (
    <div className="max-w-6xl mx-auto my-10 border border-gray-300">
      <div className="flex flex-col sm:flex-row">

        {/* Left Section */}
        <div className="sm:w-1/2 w-full flex flex-col justify-center items-center bg-white p-10">
          <div className="flex items-center gap-2">
            <p className="w-8 md:w-12 h-[2px] bg-[#414141]"></p>
            <p className="font-medium text-sm md:text-base">OUR BESTSELLERS</p>
          </div>

          <h1 className="prata-regular text-3xl lg:text-5xl sm:py-4 leading-relaxed">
            Latest Arrivals
          </h1>

          <div className="flex items-center gap-4">
            <p className="text-sm md:text-base font-semibold">SHOP NOW</p>
            <p className="w-8 md:w-11 h-[1px] bg-[#414141]"></p>
          </div>
        </div>

        {/* Right Section (Image) */}
        <img src={hero_img} className="w-full sm:w-1/2" alt="Hero" />
      </div>
    </div>
  );
};

export default Hero;
