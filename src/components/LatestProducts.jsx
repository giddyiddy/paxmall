import React, { useEffect, useState } from 'react';

const LatestProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/products")
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => setProducts(data))
      .catch(err => setError("Failed to load products"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className='w-full'>
      <div className='container w-full bg-white rounded-md p-5'>
        <h1 className='capitalize font-semibold text-xl mb-5'>
          Our Latest Products
        </h1>

        {loading && <p>Loading products...</p>}
        {error && <p className='text-red-500'>{error}</p>}

        {!loading && !error && (
          <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4'>
            {products.map((product) => (
              <div
                key={product.id || product._id} // fallback if your API uses _id
                className='bg-gray-100 rounded-md p-3 flex flex-col items-center'
              >
                <img
                  src={product.image.startsWith('http') ? product.image : `http://127.0.0.1:5000${product.image}`}
                  alt={product.title}
                  className='w-full h-[150px] object-cover rounded-md mb-3'
                />
                <h2 className='text-sm text-center mb-1'>{product.title}</h2>
                <span className='font-bold text-green-600'>Ksh. {product.price}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LatestProducts;