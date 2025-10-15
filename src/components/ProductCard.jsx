// src/components/ProductCard.jsx
import React from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white dark:bg-gray-700 rounded-lg shadow p-4 flex flex-col">
      <img
        src={product.imageUrl}
        alt={product.title}
        className="h-48 w-full object-cover rounded"
      />
      <h3 className="mt-3 text-lg font-semibold text-gray-800 dark:text-white">
        {product.title}
      </h3>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        {product.description}
      </p>
      <div className="mt-auto flex justify-between items-center">
        <span className="text-xl font-bold text-gray-900 dark:text-white">
          ₹ {product.price}
        </span>
        <button
          onClick={() => addToCart(product)}
          className="px-3 py-1 bg-blue-600 dark:bg-blue-500 text-white rounded hover:bg-blue-700 dark:hover:bg-blue-600 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
