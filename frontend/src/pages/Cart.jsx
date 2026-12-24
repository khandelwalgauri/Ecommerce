import React from 'react'
import Title from '../components/Title'
import { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';

const Cart = () => {
  const {products,currency,cartItems, updateQuantity , navigate} = useContext(ShopContext);

  const[cartData,setCartData] = useState([]);

  useEffect(()=>{
     const tempData=[];
      for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        const quantity = cartItems[productId][size];

        if (quantity > 0) {
          tempData.push({
            _id: productId,
            size,
            quantity,
      })
    }
  }
}setCartData(tempData);

  },[cartItems])


  return (
    <div className='border-t pt-14'>
      <div className='max-w-7xl mx-auto px-4'>
        <Title text1={'YOUR'} text2={'CART'} />
    </div>
    <div>
      {
        cartData.map((item, index) => {
          const productData = products.find(prod => prod._id === item._id);
          return (
            <div key={index} className="flex items-center border-t border-b py-6 text-gray-700 grid-cols-4">
              <img src={productData.image[0]} alt={productData.name} className="w-24 h-24 object-cover mr-4 flex items-start gap-6" />
              <div className="flex-1 items-center gap-4 flex-row flex sm:flex-row sm:items-center sm:gap-2.5 ">
                <h2 className="text-lg font-semibold px-2 sm:px-3 sm:py-1 bg-amber-50 ">{productData.name}</h2>
                <p className="text-gray-600 px-2 sm:px-3 sm:py-1 border bg-amber-50">{currency}{productData.price}</p>
                <p className="text-gray-600 px-2 sm:px-3 sm:py-1 border bg-amber-50">Size: {item.size}</p>
                <input className='border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1 ' type="number" min="1" value={item.quantity} onChange={(e)=>updateQuantity(item._id,item.size,parseInt(e.target.value))} />
                <img onClick={()=>updateQuantity(item._id,item.size,0)} className='w-4 mr-4 sm:w-5 cursor-pointer' src={assets.bin_icon} />
              </div>
            </div>
          )
        })}

    </div>

    <div className="flex justify-end max-w-7xl mx-auto px-4" >
      <div className='text-between mt-6'>
        <CartTotal />
        <div className='w-full text-end'>
          <button onClick={() => navigate('/checkout')} className="w-full mt-6 bg-black text-white text-sm px-8 py-3 rounded-lg hover:bg-gray-800 transition">
            Proceed to Checkout
          </button>

        </div>
      </div>
    </div>
    </div>
  )
}

export default Cart;
