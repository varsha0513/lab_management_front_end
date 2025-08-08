import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const AuthPage: React.FC = () => {
  const { role } = useParams<{ role: string }>();
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "teacher") {
      navigate("/teacher");
    } else if (role === "student") {
      navigate("/student");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-purple-100 to-blue-100 animate-fadeIn">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">
        {isSignup ? "Create Account" : "Login"} ({role})
      </h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-xl px-8 pt-6 pb-8 mb-4 w-80 transform transition-all duration-300 hover:scale-105"
      >
        {isSignup && (
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="shadow border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>
        )}

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="shadow border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            className="shadow border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <button
          type="submit"
          className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-2 px-4 rounded w-full transition-all duration-300"
        >
          {isSignup ? "Sign Up" : "Login"}
        </button>
      </form>

      <p
        onClick={() => setIsSignup(!isSignup)}
        className="text-purple-600 cursor-pointer hover:underline"
      >
        {isSignup
          ? "Already have an account? Login"
          : "Don't have an account? Sign up"}
      </p>
    </div>
  );
};

export default AuthPage;
