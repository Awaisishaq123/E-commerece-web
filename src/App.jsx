// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import CartPage from "./pages/CartPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
        {/* Show navbar only if user is logged in, or always — depending on your design */}
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              user
                ? user.isAdmin
                  ? <Navigate to="/admin" replace />
                  : <Navigate to="/user" replace />
                : <Signup />
            }
          />
          <Route
            path="/login"
            element={
              user
                ? user.isAdmin
                  ? <Navigate to="/admin" replace />
                  : <Navigate to="/user" replace />
                : <Login />
            }
          />
          <Route
            path="/signup"
            element={
              user
                ? user.isAdmin
                  ? <Navigate to="/admin" replace />
                  : <Navigate to="/user" replace />
                : <Signup />
            }
          />
          <Route
            path="/home"
            element={<Home />}
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          {/* Catch all invalid routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
