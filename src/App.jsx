import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

import Products from "./components/Products";
import Cart from "./components/Cart";
import Product from "./components/Product";
import Buynow from "./components/Buynow";
import Login from "./components/Login";
import ProtectedRoute from "./pages/ProtectedRoute";

function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const logout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-blue-300 via-purple-300 to-pink-300 text-gray-900">

      {/* HEADER */}
      <header className="bg-white/40 backdrop-blur-md shadow-md py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6">

          {/* Title */}
          <Link to="/" className="flex items-center">
            <h1 className="text-3xl font-extrabold text-white bg-black px-6 py-3 rounded-xl shadow-lg">
              MERN Ecommerce Project
            </h1>
          </Link>
          {/* Navigation */}
          <nav className="flex items-center gap-6">
            <Link
              to="/cart"
              className="px-4 py-2 bg-white text-indigo-700 rounded-lg shadow hover:bg-gray-100 transition font-semibold">
              Cart ({cart.length})
            </Link>

            {localStorage.getItem("user") ? (
              <button
                onClick={logout}
                className="px-4 py-2 bg-white text-red-600 rounded-lg shadow hover:bg-gray-100 transition font-semibold">
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="px-3 py-2 !bg-black !text-blue-700 rounded-lg text-sm hover:bg-gray-900 transition"
              >
                Login
              </Link>
            )}
          </nav>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="px-4 py-8">
        <div className="max-w-6xl mx-auto bg-white/20 backdrop-blur-lg shadow-xl p-6 rounded-2xl border border-white/30 overflow-hidden">

          <Routes>
            <Route path="/" element={<Products cart={cart} setCart={setCart} />} />
            <Route path="/product/:id" element={<Product />} />

            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart cart={cart} setCart={setCart} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/buynow/:id"
              element={
                <ProtectedRoute>
                  <Buynow />
                </ProtectedRoute>
              }
            />

            <Route path="/login" element={<Login />} />
          </Routes>

        </div>
      </main>

    </div>
  );
}

export default App;
