import React from 'react'
import { useState } from 'react';
import { Form } from 'react-router-dom';


const Login = () => {

  const [currentState , setCurrentState] = useState('Sign Up');
  const onSubmitHandler = async (event) =>{
    event.preventDefault();
  }

  return (
   <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-700'>
    <div className='inline-flex items-center gap-2 mb-2 mt-10'>
      <p className='prata-regular text-3xl '>{currentState}</p>
      <hr className='border-none h-[1.5px] w-8 bg-gray-800'/>
    </div>
    {currentState === 'Login' ? '' : <input className='w-full border px-4 py-2 rounded-sm' type="text" placeholder='Name' required />}
    <input className='w-full border px-4 py-2 rounded-sm' type="email" placeholder='Email' required />
    <input className='w-full border px-4 py-2 rounded-sm' type="password" placeholder='Password' required />
    <div className='w-full flex justify-between text-sm text-gray-600 mt-[-6px]'>
      <p className='cursor-pointer'>Forgot Password?
        {
          currentState === 'Login'
           ? <p onClick={() => setCurrentState('Sign Up')} className='text-blue-600 ml-2 inline-block'>Create an account</p>
           : <p onClick={() => setCurrentState('Login')} className='text-blue-600 ml-2 inline-block cursor-pointer'>Already have an account</p>
        }
      </p>

    </div>
    <button className='bg-black text-white font-light px-8 py-2 mt-4'>{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>
   </form>
  )
}

export default Login;
