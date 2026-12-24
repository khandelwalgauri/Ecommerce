import React, { useEffect, useState, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import search_icon from '../assets/search_icon.png';
import cross_icon from '../assets/cross_icon.png';
import { useLocation } from 'react-router-dom';

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (location.pathname.includes('collection') ) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location.pathname]);

  return showSearch && visible ? (
    <div className='border-t border-b bg-gray-50 text-center'>
      <div className='inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2'>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type='text'
          className='outline-none flex-1 bg-inherit text-sm'
          placeholder='Search products...'
        />
        <img className='w-4' src={search_icon} alt='' />
      </div>
      <img
        onClick={() => setShowSearch(false)}
        className='inline w-3 cursor-pointer'
        src={cross_icon}
        alt=''
      />
    </div>
  ) : null;
};

export default SearchBar;
