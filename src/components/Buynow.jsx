import React from "react";
import { useParams } from "react-router-dom";
import { products } from "../utils/api";
import { Link } from "react-router-dom";

export default function Buynow() {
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
    <div className="min-h-screen flex items-center justify-center px-6 py-10">

      {/* Main Card */}
      <div className="bg-white/40 backdrop-blur-xl border border-white/30 shadow-2xl rounded-2xl p-8 max-w-lg w-full text-center animate-fadeIn">

        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-500 text-white flex items-center justify-center mx-auto rounded-full shadow-md text-4xl mb-4 animate-bounce">
          ✓
        </div>

        {/* Title */}
        <h2 className="text-3xl font-extrabold text-green-700 mb-3">
          Order Confirmed!
        </h2>

        <p className="text-gray-700 mb-6">
          Thank you for your purchase. Your order has been successfully placed.
        </p>

        {/* Product Preview Section */}
        <div className="bg-white/70 rounded-xl p-5 shadow-lg mb-6">
          <img
            src={product.image}
            alt={product.name}
            className="w-40 h-40 mx-auto object-cover rounded-lg shadow mb-4"
          />

          <h3 className="text-xl font-semibold text-gray-900">
            {product.name}
          </h3>

          <p className="text-indigo-700 font-bold text-lg mb-3">
            ₹{product.price}
          </p>

          <p className="text-gray-600 text-sm">
            Estimated Delivery: <b>3 - 5 Business Days</b>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 mt-6">
          <Link
            to="/"
            className="px-5 py-2 bg-black text-white rounded-lg shadow hover:bg-gray-900 transition"
          >
            Back to Home
          </Link>

          <Link
            to="/cart"
            className="px-5 py-2 bg-white text-indigo-700 rounded-lg shadow border border-indigo-300 hover:bg-indigo-50 transition"
          >
            View Cart
          </Link>
        </div>

      </div>
    </div>
  );
}
