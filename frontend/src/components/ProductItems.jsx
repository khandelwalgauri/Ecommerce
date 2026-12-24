import React from 'react'
import { ShopContext } from '../context/ShopContext.jsx';
import { Link } from 'react-router-dom';
import { useContext } from 'react';


const ProductItems = ({id, image, name, price}) => {
   const {currency} = useContext(ShopContext);

  return (

      <Link to={`/product/${id}`} className='text-gray-700 cursor-pointer'>
         <div className='overflow-hidden'>
           <img src={image[0]}  className='hover:scale-110 transition ease-in-out h-auto' alt={name} />
         </div>
            <p className='pt-3 pb-1 text-sm *:font-bold'>{name}</p>
            <p className='text-sm font-medium'>{currency}{price}</p>

      </Link>

  );
};

export default ProductItems;
