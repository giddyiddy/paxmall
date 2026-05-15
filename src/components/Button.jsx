import React from "react";
import { useNavigate } from "react-router-dom";

const Button = () => {

  const navigate = useNavigate();

  const goToAddPost = () => {
    navigate("/new-post");   // route to Add New Post page
  };

  return (
    <div className="p-5 flex justify-center items-center">
    <button
      onClick={goToAddPost}
      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition "
    >
      + Add New Post
    </button>
    </div>
  );
};

export default Button;