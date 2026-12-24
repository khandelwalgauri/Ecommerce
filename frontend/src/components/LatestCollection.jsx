import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext.jsx'
import Title from './Title.jsx'
import ProductItem from './ProductItems.jsx'

const LatestCollection = () => {
   const { products } = useContext(ShopContext);
   const [latestProducts,setlatestProducts] = useState([]);



      useEffect(() => {
        setlatestProducts(products.slice(0,10));

      },[]);
  return (
    <div className='my-10 max-w-7xl mx-auto px-4'>
      <div className='text-center py-8 text-3xl'>
         <Title text1={"LATEST"}  text2={"COLLECTION"} />
         <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>our latest products-something special just for you</p>
    </div>
     {/* Products Grid */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 gap-y-6 px-4 sm:px-8 md:px-12'>

        {
          latestProducts.map((item,index)=>(
            <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
          ))
        }

      </div>

    </div>
  )
}

export default LatestCollection;
