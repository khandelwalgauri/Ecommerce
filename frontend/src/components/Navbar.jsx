import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";   // direct import
import search_icon from "../assets/search_icon.png";
import profile_icon from "../assets/profile_icon.png";
import cart_icon from "../assets/cart_icon.png";
import menu_icon from "../assets/menu_icon.png";
import dropdown_icon from "../assets/dropdown_icon.png";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";


const Navbar = () => {

      const [visible, setVisible] = React.useState(false);
      const { setShowSearch , getCartCount } = useContext(ShopContext);

  return (
    <div className="flex items-center justify-between px-10 py-4 ">
     <Link to="/"><img src={logo} className="w-36" alt="forever"/></Link>

      {/* Menu */}
      <ul className="hidden sm:flex gap-8 text-sm text-gray-600">
          <NavLink to="/" className="flex flex-col items-center gap-1 ">
          <p>HOME</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>

          <NavLink to="/collection" className="flex flex-col items-center gap-1 ">
          <p>COLLECTION</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>

          <NavLink to="/about" className="flex flex-col items-center gap-1">
          <p>ABOUT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>

          <NavLink to="/contact" className="flex flex-col items-center gap-1">
          <p>CONTACT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
      </ul>

       <div className="flex items-center gap-6">
        <img onClick={() => setShowSearch(true)} src={search_icon} className="w-6 cursor-pointer" alt="search" />

        <div className="group relative">
          <Link to="/login"><img src={profile_icon} className="w-6 cursor-pointer items-center " alt="profile" /></Link>
          <div className="group-hover:block hidden absolute right-0 dropdown-menu pt-4 ">
           <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
            <p className="cursor-pointer hover:text-black">Profile</p>
            <p className="cursor-pointer hover:text-black">Orders</p>
            <p className="cursor-pointer hover:text-black">Logout</p>
           </div>
          </div>

        </div>
        <Link to="/cart" className="relative">
           <img src={cart_icon} className="w-5 min-w-5" alt="" />
           <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">{getCartCount()}</p>
        </Link>
        <img onClick={() => setVisible(true)} src={menu_icon} className="w-6 cursor-pointer sm:hidden" alt="menu" />
      </div>

            <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
               <div className="flex flex-col text-gray-600 ">
                <div onClick={() => setVisible(false)} className="flex items-center gap-4 p-3 cursor-pointer border-b border-gray-300">
                    <img src={dropdown_icon} className="h-4 rotate-180" alt="" />
                    <p>Back</p>
                </div>
                <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 hover:bg-gray-100 border-b border-gray-300" to="/">HOME</NavLink>
                <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 hover:bg-gray-100 border-b border-gray-300" to="/collection">COLLECTION</NavLink>
                <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 hover:bg-gray-100 border-b border-gray-300" to="/about">ABOUT</NavLink>
                <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 hover:bg-gray-100 border-b border-gray-300" to="/contact">CONTACT</NavLink>
            </div>

         </div>
    </div>
  );
};

export default Navbar;
