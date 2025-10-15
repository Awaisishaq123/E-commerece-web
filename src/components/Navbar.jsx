// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow px-4 py-3 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-gray-800 dark:text-white">
        AutoMart
      </Link>
      <div className="space-x-4 flex items-center">
        {user ? (
          <>
            {user.isAdmin ? (
              <Link to="/admin" className="text-blue-600 dark:text-blue-400 font-medium">
                Admin Dashboard
              </Link>
            ) : (
              <Link to="/user" className="text-gray-700 dark:text-white">
                User Dashboard
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="bg-red-600 dark:bg-red-500 text-white rounded px-3 py-1 hover:bg-red-700 dark:hover:bg-red-600"
            >
              Logout
            </button>
            <Link
              to="/cart"
              className="bg-pink-500 text-white rounded px-3 py-1 hover:bg-pink-400"
            >
              Cart
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="bg-red-600 dark:bg-red-500 text-white rounded px-3 py-1 hover:bg-red-700 dark:hover:bg-red-600"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-blue-600 dark:bg-blue-500 text-white rounded px-3 py-1 hover:bg-blue-700 dark:hover:bg-blue-600"
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
