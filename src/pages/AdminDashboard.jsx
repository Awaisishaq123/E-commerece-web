// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import AdminModal from "../components/AdminModal";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      const col = collection(db, "products");
      const snap = await getDocs(col);
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setProducts(list);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "products", id));
      fetchProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  const openModalForEdit = (product) => {
    setEditProduct(product);
    setModalOpen(true);
  };

  const openModalForAdd = () => {
    setEditProduct(null);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
        <button
          onClick={openModalForAdd}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Add Product
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-gray-100 dark:bg-gray-800 rounded shadow p-4"
          >
            <img
              src={p.imageUrl}
              alt={p.title}
              className="h-40 w-full object-cover rounded"
            />
            <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
            <p className="mt-1">{p.description}</p>
            <div className="mt-2 flex justify-between items-center">
              <span className="font-bold">₹ {p.price}</span>
              <div className="space-x-2">
                <button
                  onClick={() => openModalForEdit(p)}
                  className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <AdminModal
          product={editProduct}
          onClose={() => {
            setModalOpen(false);
            fetchProducts();
          }}
        />
      )}
    </div>
  );
}
