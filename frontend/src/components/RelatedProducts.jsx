import React from 'react'
import {useContext,useEffect ,useState} from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title.jsx';
import ProductItem from './ProductItems.jsx'

const RelatedProducts = ({category,subCategory}) => {
  const{products} = useContext(ShopContext);
  const[related , setRelated] = useState([]);


  useEffect(() => {
    if(products.length > 0){
      let productsCopy = products.slice();
      productsCopy = productsCopy.filter((item)=> category === item.category);
      productsCopy = productsCopy.filter((item)=> subCategory === item.subCategory);
       setRelated(productsCopy.slice(0,5));
    }

  },[category, products, subCategory])

  return (
    <div className='my-10 max-w-7xl mx-auto px-4'>
      <div className='text-center text-3xl py-2'>
        <Title text1={'Related'} text2={'Products'}/>

      </div>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 '>
        {related.map((item,index)=>{
          return(
            <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
          )
        })}
      </div>

    </div>
  )
}

export default RelatedProducts
