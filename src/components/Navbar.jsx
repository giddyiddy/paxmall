import React, { useState } from 'react'
import Logo from './../assets/paxmall.png'
import Image1 from './../assets/pax.png'
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { IoMdSearch } from "react-icons/io";

const Navlinks = [
  {
    id: 1,
    name: "Electronics",
    submenu: ["Phones", "Laptops", "Headphones", "TV", "Cameras"]
  },
  {
    id: 2,
    name: "Fashion",
    submenu: ["Men Clothing", "Women Clothing", "Shoes", "Bags"]
  },
  {
    id: 3,
    name: "Home & Kitchen",
    submenu: ["Furniture", "Cookware", "Decor", "Lighting"]
  },
  {
    id: 4,
    name: "Kids & Toys",
    submenu: ["Toys", "Games", "School Bags", "Baby Clothes"]
  }
]

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Search handler
  const handleSearch = () => {
    if (searchTerm.trim() !== '') {
      window.location.href = `/search?query=${encodeURIComponent(searchTerm)}`;
    }
  }

  return (
    <div className='w-full fixed top-0 left-0 z-50'>

      {/* Upper Bar */}
      <div className='w-full bg-yellow-300'>
        <div className='container flex justify-center items-center gap-5 py-2'>
          <img src={Logo} alt="logo" className='w-[50px]' />
          <p className='italic font-semibold'>Pax Mall, Shop in peace, Save money</p>
          <FaShoppingCart className='text-xl'/>
        </div>
      </div>

      {/* Lower Bar */}
      <div className='w-full bg-black'>
        <div className='container p-4 items-center'>

          {/* Logo + Account + Cart */}
          <div className='flex justify-between items-center'>
            <a href="/"><img src={Image1} alt="" className='w-[120px]' /></a>

            <div className='flex items-center gap-6'>
              <div className='flex items-center gap-1 text-white hover:text-yellow-500 cursor-pointer'>
                <FaUser />
                <p>Account</p>
              </div>

              <div className='flex items-center gap-1 text-white hover:text-yellow-500 cursor-pointer'>
                <FaShoppingCart />
                <p>Cart</p>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className='flex justify-center mt-4'>
            <div className='relative'>
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className='w-[450px] lg:w-[700px] py-2 pl-4 pr-12 rounded-full border outline-none'
              />
              <IoMdSearch
                className='absolute right-3 top-1/2 -translate-y-1/2 text-white bg-black w-10 h-10 p-2 rounded-full cursor-pointer'
                onClick={handleSearch}
              />
            </div>
          </div>

          {/* Navigation Links */}
          <ul className='flex justify-center gap-12 mt-6 text-white invisible lg:visible md:visible'>
            {Navlinks.map((item) => (
              <li
                key={item.id}
                onMouseEnter={() => setActiveMenu(item)}
                className="cursor-pointer hover:text-yellow-400"
              >
                {item.name}
              </li>
            ))}
          </ul>

        </div>

        {/* Mega Menu Dropdown */}
        {activeMenu && (
          <div
            className="max-w-full bg-blue-950 text-white shadow-lg py-2 rounded-lg z-50 hidden lg:block md:block"
            onMouseLeave={() => setActiveMenu(null)}
          >
            <div className="container flex gap-12 ml-10 ">

              {/* Left Side - Submenu */}
              <div className="border-r-2 border-white pr-60 ">
                <div className="grid grid-cols-2 gap-10">
                  {activeMenu.submenu.map((sub, idx) => (
                    <div key={idx} className="hover:text-yellow-400 cursor-pointer ">
                      {sub}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side - Featured Content */}
              <div className="flex flex-col gap-5">
                <h2 className="text-xl font-semibold text-yellow-400">Blogs</h2>
                <a href="" className='capitalize hover:text-blue-500'>Read our blog</a>
              </div>

              <div className='flex flex-col py-4 ml-20 justify-center items-center'>
                <div className='w-[300px] h-[200px] bg-gray-500 rounded-lg items-center justify-center '>
                  <div className='flex flex-col justify-center items-center pt-5 gap-4'>
                    <h1 className='font-semibold text-xl'>latest collection</h1>
                    <p className='text-center'>Check out our newest in <br />Electronics</p>
                  </div>
                  <div className='flex justify-center py-4'>
                    <button className='border py-2 px-4 bg-white font-bold rounded-full hover:bg-yellow-200 hover:scale-105'>
                      <a href="" className='text-black hover:text-white'>Shop now</a>
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Links */}
            <div className='flex items-center justify-between border-t-4 border-gray-700 mt-7 shadow-lg '>
              <ul className='flex gap-5 justify-center m-2 text-gray-400'>
                <li className='hover:text-white cursor-pointer'>BLOGS</li>
                <li className='hover:text-white cursor-pointer'>HELP CENTER</li>
                <li className='hover:text-white cursor-pointer'>CONTACT US</li>
              </ul>

               <div className='flex justify-center '>
                <h1 className='mr-5 text-yellow-300'>Current promotions</h1>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  )
}

export default Navbar