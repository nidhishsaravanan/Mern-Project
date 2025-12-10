import React from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../utils/api";

export default function Product() {
  const { id } = useParams();
  const product = products.find((product) => product._id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-red-600">
        Product not found
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="bg-white/30 backdrop-blur-lg border border-white/40 shadow-2xl rounded-2xl p-8 max-w-2xl w-full text-center">

        {/* IMAGE */}
        <img
          src={product.image}
          alt={product.name}
          className="w-64 h-64 object-cover rounded-xl shadow-lg mx-auto mb-6"
        />

        {/* NAME */}
        <h3 className="text-3xl font-bold text-gray-900 mb-3">
          {product.name}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-gray-700 text-md mb-3">
          {product.description}
        </p>

        {/* PRICE */}
        <p className="text-2xl font-semibold text-indigo-700 mb-6">
          ₹{product.price}
        </p>

        {/* BUTTONS */}
        <div className="flex items-center justify-center gap-4">
          <Link
            to={`/buynow/${product._id}`}
            className="px-3 py-2 !bg-black !text-blue-700 rounded-lg text-sm hover:bg-gray-900 transition"
          >
            Buy Now
          </Link>

          <Link
            to="/"
            className="px-3 py-2 !bg-black !text-blue-700 rounded-lg text-sm hover:bg-gray-900 transition"
          >
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}
