import React from 'react'
import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const Hero = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 4000,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className='w-full min-h-[550px] lg:min-h-[700px]  pt-64 lg:pt-60'>
      <div className='grid grid-cols-1 lg:grid-cols-4 gap-6 m-10'>

        {/* Sidebar */}
        <div className='bg-white p-5 rounded-md shadow'>
          <h1 className='capitalize font-semibold mb-4'>Our categories</h1>
          <ul className='ml-8 list-disc list-inside space-y-2'>
            <li>Phones</li>
            <li>Laptops</li>
            <li>Watches</li>
            <li>Headphones</li>
            <li>Accessories</li>
          </ul>
        </div>

        {/* Slider */}
        <div className='lg:col-span-3'>
          <Slider {...settings} className='w-full rounded-lg'>
            <div>
              <img src="https://picsum.photos/500/300" alt="product" className='w-full h-[300px] object-cover rounded-md' />
            </div>
            <div>
              <img src="https://picsum.photos/501/300" alt="product" className='w-full h-[300px] object-cover rounded-md' />
            </div>
            <div>
              <img src="https://picsum.photos/502/300" alt="product" className='w-full h-[300px] object-cover rounded-md' />
            </div>
            <div>
              <img src="https://picsum.photos/503/300" alt="product" className='w-full h-[300px] object-cover rounded-md' />
            </div>
          </Slider>
        </div>

      </div>
    </div>
  )
}

/* Custom Arrows */
const NextArrow = ({ onClick }) => (
  <div
    className='absolute top-1/2 -translate-y-1/2 right-2 bg-black text-yellow-400 p-3 rounded-full cursor-pointer  hover:bg-yellow-400 hover:text-black transition z-20'
    onClick={onClick}
  >
    <FaArrowRight />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div
    className='absolute top-1/2 -translate-y-1/2 left-2 bg-black text-yellow-400 p-3 rounded-full cursor-pointer  hover:bg-yellow-400 hover:text-black transition z-20'
    onClick={onClick}
  >
    <FaArrowLeft />
  </div>
);

export default Hero;