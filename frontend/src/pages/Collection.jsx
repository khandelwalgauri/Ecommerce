import React, { useContext, useEffect, useState, useCallback } from 'react';
import { ShopContext } from '../context/ShopContext';
import dropdown_icon from '../assets/dropdown_icon.png';
import ProductItems from '../components/ProductItems';
import Title from '../components/Title';


const Collection = () => {
  const { products , search , showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(true);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevant');


  // ✅ Toggle Category
  const toggleCategory = (e) => {
    const value = e.target.value;
    if (category.includes(value)) {
      setCategory(prev => prev.filter(item => item !== value));
    } else {
      setCategory(prev => [...prev, value]);
    }
  };

  // ✅ Toggle SubCategory
  const toggleSubCategory = (e) => {
    const value = e.target.value;
    if (subCategory.includes(value)) {
      setSubCategory(prev => prev.filter(item => item !== value));
    } else {
      setSubCategory(prev => [...prev, value]);
    }
  };

  // ✅ Apply Filters
  const applyFilter = useCallback(() => {
    let productsCopy = products.slice();

    if(showSearch && search){
      productsCopy = productsCopy.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter(item =>
        category.includes(item.category)
      );
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item =>
        subCategory.includes(item.subCategory)
      );
    }

    (productsCopy);
  }, [products, search, showSearch, category, subCategory]);

 useEffect(() => {
  let sortedProducts = [...filterProducts];

  if (sortType === 'low-high') {
    sortedProducts.sort((a, b) => a.price - b.price);
  }
  else if (sortType === 'high-low') {
    sortedProducts.sort((a, b) => b.price - a.price);
  }
  else {
    applyFilter();
    return;
  }
  // Update the state with sorted products (if any issue change this setFilterProducts to setSortedProducts)
(sortedProducts);

}, [sortType, applyFilter, filterProducts]); // 🔥 sortType, applyFilter, filterProducts

  // ✅ Initial Load
  useEffect(() => {
    setFilterProducts(products);
  }, [products]);

  // ✅ Re-filter on category/subCategory change
  useEffect(() => {
    applyFilter();
  }, [applyFilter]);

// Helper function to sort products
// const getSortedProducts = (products, sortType) => {
//   let sortedProducts = [...products];
//   if (sortType === 'low-high') {
//     sortedProducts.sort((a, b) => a.price - b.price);
//   } else if (sortType === 'high-low') {
//     sortedProducts.sort((a, b) => b.price - a.price);
//   }
//   return sortedProducts;
// };

  // ✅ Re-sort on sortType change
//   useEffect(() => {
//   setFilterProducts(getSortedProducts(filterProducts, sortType));
// }, [sortType]);

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t px-4 sm:px-8 md:px-12'>
      {/* Left Filter Panel */}
      <div className='min-w-60'>
        <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>
          FILTERS
          <img src={dropdown_icon} className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} alt="" />
        </p>

        {/* Category Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap2 text-sm font-light text-gray-700'>
            {['Men', 'Women', 'Kids'].map(cat => (
              <label key={cat} className='flex gap-2'>
                <input
                  type="checkbox"
                  className='w-3'
                  value={cat}
                  onChange={toggleCategory}
                  checked={category.includes(cat)}
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        {/* SubCategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>TYPE</p>
          <div className='flex flex-col gap2 text-sm font-light text-gray-700'>
            {['Topwear', 'Bottomwear', 'Winterwear'].map(type => (
              <label key={type} className='flex gap-2'>
                <input
                  type="checkbox"
                  className='w-3'
                  value={type}
                  onChange={toggleSubCategory}
                  checked={subCategory.includes(type)}
                />
                {type}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Right Product Grid */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={' ALL'} text2={'COLLECTIONS'} />
          <select onChange={(e) => setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {filterProducts.map((item, index) => (
            <ProductItems
              key={index}
              name={item.name}
              id={item._id}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;