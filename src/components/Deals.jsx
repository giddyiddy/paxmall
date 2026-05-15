import React from 'react';
import Image1 from './../assets/vi.jpeg';

const products = [
  {
    id: 1,
    name: 'Vitron HTC3218, 32" Indoor',
    price: 8200,
    image: Image1,
  },
  {
    id: 2,
    name: 'Samsung Galaxy S22 Ultra',
    price: 95000,
    image: Image1,
  },
  {
    id: 3,
    name: 'iPhone 14 Pro Max',
    price: 120000,
    image: Image1,
  },
  {
    id: 1,
    name: 'Vitron HTC3218, 32" Indoor',
    price: 8200,
    image: Image1,
  },
  {
    id: 2,
    name: 'Samsung Galaxy S22 Ultra',
    price: 95000,
    image: Image1,
  },
  {
    id: 3,
    name: 'iPhone 14 Pro Max',
    price: 120000,
    image: Image1,
  },
  {
    id: 1,
    name: 'Vitron HTC3218, 32" Indoor',
    price: 8200,
    image: Image1,
  },
  {
    id: 2,
    name: 'Samsung Galaxy S22 Ultra',
    price: 95000,
    image: Image1,
  },
  {
    id: 3,
    name: 'iPhone 14 Pro Max',
    price: 120000,
    image: Image1,
  },
  // Add more products here
];

const Deals = () => {
  return (
    <div className='py-10 w-full'>
      <div className='container w-full bg-white rounded-md p-5 grid grid-cols-1'>
        <h1 className='capitalize font-semibold text-xl mb-5'>Deals you can't miss!</h1>
        <div className='flex gap-6 overflow-x-auto'>
          {products.map((product) => (
            <div
              key={product.id}
              className='flex-shrink-0 w-[150px] h-[250px] bg-gray-100 rounded-md p-3 flex flex-col items-center'
            >
              <img
                src={product.image}
                alt={product.name}
                className='w-full h-[150px] object-cover rounded-md mb-3'
              />
              <h2 className='text-sm text-center mb-1'>{product.name}</h2>
              <span className='text-black font-bold'>Ksh. {product.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Deals;