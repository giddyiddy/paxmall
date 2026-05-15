import { useEffect, useState } from "react";

const Posts = () => {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="w-full mt-7 bg-yellow-400">
       <h1>All Products</h1>
    <div className="flex justify-center items-end">
     

      {products.map((product) => (
        <div key={product.id} style={{ border: "1px solid transparent", margin: 10, padding: 10 }}>
          

          <img
            src={product.image}
            alt={product.title}
            width="150"
          />
          <h2>{product.title}</h2>


          <p>{product.excerpt}</p>

          <strong>Ksh. {product.price}</strong>

        </div>
      ))}

    </div>
    </div>
  );
};

export default Posts;