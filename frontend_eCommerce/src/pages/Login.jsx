import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc"; // Google Icon from React Icons

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Both fields are required!");
      return;
    }
    console.log("Logging in with:", { email, password, rememberMe });
    setError("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <div className="bg-gray-900 p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-4">Login</h2>
        
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-700 bg-gray-800 rounded p-2 mt-1 text-white focus:outline-none focus:border-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-700 bg-gray-800 rounded p-2 mt-1 text-white focus:outline-none focus:border-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                className="w-4 h-4 text-blue-500 bg-gray-700 border-gray-600 focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-400">Remember Me</span>
            </label>
            <Link to="/forgot-password" className="text-blue-400 hover:underline">Forgot Password?</Link>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition p-2 rounded font-semibold"
          >
            Login
          </button>
        </form>

        <div className="text-center my-4">— OR —</div>

        {/* Google Login Button with React Icon */}
        <button className="w-full flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 transition p-2 rounded font-semibold">
          <FcGoogle className="text-2xl" /> {/* Google Icon */}
          Login with Google
        </button>

        <div className="text-center mt-4">
          <p className="text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-400 font-semibold hover:underline">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
