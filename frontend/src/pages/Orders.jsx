import React from 'react'
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext.jsx';
import Title from '../components/Title.jsx';




const Orders = () => {
  const { products,currency} = useContext(ShopContext);
  return (
    <div className='border-t pt-16'>
      <div className='text-3xl font-semibold mb-12'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>
      <div>
        {
          products.slice(1,4).map((item,index)=>(
            <>
              <div key={index} className='flex items-center gap-3 mt-2 justify-between text-gray-800 pb-4'>
                <div className='flex items-start gap-6 text-sm md:text-base'>
                  <img src={item.image[0]} alt="" className='w-16 sm:w-20' />
                  <div>
                    <p className='font-medium sm:text-base'>{item.name}</p>
                    <div className='text-gray-700 text-base flex items-center gap-3 mt-2 '></div>
                      <p className='text-md'>{currency}{item.price}</p>
                      <p>Quantity: 1</p>
                      <p>Size: Medium</p>
                    </div>
                <p className='text-gray-600 mt-2'>Date: <span className='text-gray-400'>25 ,july,2004</span></p>
                </div>
              </div>
              <div className='md:w-1/2 flex justify-between items-center mb-8'>
              <div className='flex items-center gap-2'>
                 <p className='min-w-2 h-2 rounded-full bg-gray-500'></p>
                 <p className='text-sm md:text-base flex-row'>Ready to ship</p>
              </div>
                 <button className='border px-4 py-2 text-sm font-medium rounded-sm'>Track Order</button>
              </div>
              <div>

              </div>
            </>
         ))


          }

      </div>

      </div>



  )
}

export default Orders;
