import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';


const CartTotal = () => {

  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-sm">
       <div className="text-xl font-semibold text-gray-800 mb-6">CartTotal</div>
  <div className="flex justify-between text-gray-600 text-sm">
    <span>Subtotal</span>
    <span>{currency} {getCartAmount()}.00</span>
  </div>

  <hr className="my-4" />

  <div className="flex justify-between text-gray-600 text-sm">
    <span>Delivery Fee</span>
    <p>{currency} {delivery_fee}.00</p>
  </div>

  <hr className="my-4" />

  <div className="flex justify-between text-lg font-semibold">
    <p>Total</p>
    <p>
      {currency} {getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee}.00
    </p>
  </div>

</div>

  )
}

export default CartTotal;
