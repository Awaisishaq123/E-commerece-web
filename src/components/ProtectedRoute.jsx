// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    // You can put a spinner or loading UI here
    return <div className="text-center p-4 dark:text-white">Loading...</div>;
  }

  if (!user) {
    // If not logged in, redirect to login and preserve where user wanted to go
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (adminOnly && !user.isAdmin) {
    // If user is logged in but not admin, redirect to user dashboard or home
    return <Navigate to="/" replace />;
  }

  return children;
}
