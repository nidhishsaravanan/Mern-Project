import React from "react";

export default function Cart({ cart, setCart }) {
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item._id !== id));
  };

  const total = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);

  return (
    <div className="px-4 py-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Your Cart</h2>

      {cart.length === 0 && (
        <div className="text-center text-gray-700 text-lg font-medium bg-white/40 py-10 rounded-xl shadow">
          Your cart is empty 🛒
        </div>
      )}

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item._id}
            className="flex items-center justify-between bg-white/80 p-4 rounded-xl shadow-md hover:shadow-lg transition"
          >
            {/* PRODUCT INFO */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                {item.name}
              </h3>
              <p className="text-indigo-700 font-bold">₹{item.price}</p>
            </div>

            {/* REMOVE BUTTON */}
            <button
              onClick={() => removeFromCart(item._id)}
              className="px-3 py-2 !bg-black !text-blue-700 rounded-lg text-sm hover:bg-gray-900 transition">
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* TOTAL SECTION */}
      {cart.length > 0 && (
        <div className="mt-6 bg-white/60 p-5 rounded-xl shadow-lg flex justify-between items-center">
          <h3 className="text-2xl font-semibold">Total:</h3>
          <p className="text-2xl font-bold text-indigo-700">₹{total}</p>
        </div>
      )}
    </div>
  );
}
