// src/pages/UserDashboard.jsx
import React from "react";
import Home from "./Home";
import { useAuth } from "../context/AuthContext";

export default function UserDashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-4">
      <div className="max-w-4xl mx-auto bg-gray-100 dark:bg-gray-800 rounded shadow p-6">
        <h1 className="text-2xl font-semibold mb-4">
          Welcome, {user?.email || "User"}!
        </h1>
        <p className="mb-6">
          This is your dashboard where you can view available products.
        </p>
        <Home />
      </div>
    </div>
  );
}
