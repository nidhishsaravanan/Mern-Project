import React from "react";
import { products } from "../utils/api";
import { Link } from "react-router-dom";

export default function Products({ setCart, cart }) {
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="px-4 py-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">All Products</h2>

      {/* GRID LAYOUT */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white/80 rounded-xl shadow-md hover:shadow-xl transition p-4 flex flex-col items-center text-center"
          >
            {/* PRODUCT IMAGE */}
            <img
              src={product.image}
              alt={product.name}
              className="w-40 h-40 object-cover rounded-md mb-3"
            />

            {/* PRODUCT NAME */}
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {product.name}
            </h3>

            {/* DESCRIPTION */}
            <p className="text-sm text-gray-600 mb-2">{product.description}</p>

            {/* PRICE */}
            <p className="text-indigo-700 font-bold text-lg mb-4">
              ₹{product.price}
            </p>

            {/* BUTTONS */}
            <div className="flex gap-3">
              <Link
                to={`/product/${product._id}`}
                className="px-3 py-2 !bg-black !text-blue-700 rounded-lg text-sm hover:bg-gray-900 transition">
                View Product
              </Link>

              <button
                onClick={() => addToCart(product)}
                className="px-3 py-2 !bg-black !text-blue-700 rounded-lg text-sm hover:bg-gray-900 transition">
                Add to Cart
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

