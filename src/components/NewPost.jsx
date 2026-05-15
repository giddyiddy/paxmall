import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Posts from "./Posts";

const NewPost = () => {

  const navigate = useNavigate();

  const [product, setProduct] = useState({
    title: "",
    excerpt: "",
    content: "",
    image: "",
    price: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    if (!product.title || !product.price) {
      setMessage("Title and Price are required!");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://127.0.0.1:5000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
      });

      if (!response.ok) {
        throw new Error("Failed to create product");
      }

      setMessage("✅ Product created successfully!");

      // Clear form
      setProduct({
        title: "",
        excerpt: "",
        content: "",
        image: "",
        price: ""
      });

      // Redirect to products page after 1 second
      setTimeout(() => {
        navigate("/posts");
      }, 1000);

    } catch (error) {
      setMessage("❌ Error creating product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center  p-5 pt-64  ">

      <h2 className="text-white text-2xl mb-6 font-bold">
        Add New Product
      </h2>

      {message && (
        <p className="mb-4 text-yellow-300">
          {message}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-gray-700 w-full max-w-md flex flex-col gap-4 p-8 rounded-lg shadow-lg "
      >

        <input
          type="text"
          name="title"
          placeholder="Product Name"
          value={product.title}
          onChange={handleChange}
          className="py-2 px-4 rounded-md outline-none"
        />

        <textarea
          name="excerpt"
          placeholder="Short Description"
          value={product.excerpt}
          onChange={handleChange}
          className="py-2 px-4 rounded-md outline-none"
        />

        <textarea
          name="content"
          placeholder="Full Description"
          value={product.content}
          onChange={handleChange}
          className="py-2 px-4 rounded-md outline-none"
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={product.image}
          onChange={handleChange}
          className="py-2 px-4 rounded-md outline-none"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          className="py-2 px-4 rounded-md outline-none"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-yellow-300 hover:bg-yellow-500 text-black font-semibold py-2 rounded-md transition"
        >
          {loading ? "Publishing..." : "Publish"}
        </button>

      </form>
        <Posts />
    </div>
  );
};

export default NewPost;