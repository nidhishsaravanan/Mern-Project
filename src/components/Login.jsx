import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email.trim()) return;
    localStorage.setItem("user", email);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">

      {/* Login Card */}
      <div className="bg-white/40 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-md border border-white/30">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
          Login
        </h2>

        {/* INPUT FIELD */}
        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-1">
            Enter Email
          </label>
          <input
            type="email"
            placeholder="example@gmail.com"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          className="px-3 py-2 !bg-black !text-blue-700 rounded-lg text-sm hover:bg-gray-900 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
}

