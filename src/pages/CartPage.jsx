// src/pages/CartPage.jsx
import React from "react";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce((acc, item) => acc + item.price * (item.qty || 1), 0);

  return (
    <div className="min-h-screen p-4 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>

      {cart.length === 0 ? (
        <p className="mt-4">Cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <div
              key={item.id}
              className="flex items-center bg-gray-100 dark:bg-gray-800 p-4 rounded shadow"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-16 w-16 object-cover rounded"
              />
              <div className="ml-4 flex-grow">
                <h3 className="text-lg">{item.title}</h3>
                <p>Qty: {item.qty}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold">₹ {item.price * (item.qty || 1)}</p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="mt-2 text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="mt-6 text-right">
            <p className="text-2xl font-bold">Total: ₹ {total}</p>
            <button
              onClick={clearCart}
              className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
