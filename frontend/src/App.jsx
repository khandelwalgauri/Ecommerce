import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './pages/home'
import About from './pages/About'
import Collection from './pages/Collection'
import Contact from './pages/contact'
import Login from './pages/login'
import PlaceOrder from './pages/Placeorder'
import Orders from './pages/Orders'
import Navbar from './components/Navbar'
import CartPage from './pages/cart'
import Product from './pages/product';
import Footer from './components/footer';
import SearchBar from './components/SearchBar';
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <ToastContainer />
      <Navbar />
      <SearchBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/Collection' element={<Collection />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/placeorder' element={<PlaceOrder />} />
        <Route path='/orders' element={<Orders />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<PlaceOrder />} />
        <Route path="/order" element={<Orders />} />
      </Routes>
       <Footer/>
    </div>
  )
}

export default App
