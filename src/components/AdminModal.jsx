// src/components/AdminModal.jsx
import React, { useEffect, useState } from "react";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";

export default function AdminModal({ product, onClose }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (product) {
      setTitle(product.title || "");
      setPrice(product.price || "");
      setDescription(product.description || "");
      setImageUrl(product.imageUrl || "");
    } else {
      setTitle("");
      setPrice("");
      setDescription("");
      setImageUrl("");
    }
  }, [product]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (product) {
        await updateDoc(doc(db, "products", product.id), {
          title,
          price: +price,
          description,
          imageUrl
        });
      } else {
        await addDoc(collection(db, "products"), {
          title,
          price: +price,
          description,
          imageUrl
        });
      }
      onClose();
    } catch (err) {
      console.error("Error saving product:", err);
      // Optionally show error to user
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 p-6 rounded-lg w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">
          {product ? "Edit Product" : "Add Product"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block dark:text-gray-300">Title</label>
            <input
              type="text"
              className="w-full mt-1 p-2 border rounded dark:bg-gray-700 dark:text-white"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block dark:text-gray-300">Price</label>
            <input
              type="number"
              className="w-full mt-1 p-2 border rounded dark:bg-gray-700 dark:text-white"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block dark:text-gray-300">Description</label>
            <textarea
              className="w-full mt-1 p-2 border rounded dark:bg-gray-700 dark:text-white"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block dark:text-gray-300">Image URL</label>
            <input
              type="text"
              className="w-full mt-1 p-2 border rounded dark:bg-gray-700 dark:text-white"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end space-x-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-500 dark:bg-gray-600 text-white rounded hover:bg-gray-600 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded hover:bg-blue-700 dark:hover:bg-blue-600"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
