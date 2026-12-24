import React from 'react'
import { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext.jsx';
import ProductItems from './ProductItems.jsx';
import Title from './Title.jsx';

const BestSeller = () => {
const {products} = useContext(ShopContext);
const [bestseller, setbestseller] = useState([]);

 useEffect(()=>{
  const bestProduct = products.filter((item) =>(item.bestseller));
  console.log("Best Products:",bestProduct);
  setbestseller(bestProduct.slice(0,5));

  },[products]);
  return (
    <div className='my-10 max-w-7xl mx-auto px-4'>
      <div className='text-center text-3xl py-8 gap-4 '>
         <Title text1={'BEST'} text2={'SELLER'}  />
         <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-500 mt-2'>
          Our most popular products based on sales
         </p>
      </div>
       <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 gap-y-6 px-4 sm:px-8 md:px-12'>
         {
          bestseller.map((item,index)=>(
            <ProductItems key={index} id={item.id || item._id}  image={item.image} name={item.name} price={item.price} />
          ))
         }
      </div>

    </div>
  )
}

export default BestSeller;
