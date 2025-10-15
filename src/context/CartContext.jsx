// src/context/CartContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useAuth } from "./AuthContext";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (!user || !user.uid) {
      // No user logged in, clear cart
      setCart([]);
      return;
    }
    const loadCart = async () => {
      try {
        const cartRef = doc(db, "carts", user.uid);
        const cartSnap = await getDoc(cartRef);
        if (cartSnap.exists()) {
          const data = cartSnap.data();
          setCart(data.items || []);
        } else {
          setCart([]);
        }
      } catch (error) {
        console.error("Error loading cart:", error);
      }
    };
    loadCart();
  }, [user]);

  const saveCart = async (items) => {
    if (!user || !user.uid) return;
    const cartRef = doc(db, "carts", user.uid);
    try {
      await setDoc(cartRef, { items }, { merge: true });
    } catch (error) {
      console.error("Error saving cart:", error);
    }
  };

  const addToCart = async (product) => {
    // product.id must exist
    if (!product || !product.id) {
      console.error("Invalid product to addToCart:", product);
      return;
    }
    const existing = cart.find(i => i.id === product.id);
    let newCart;
    if (existing) {
      newCart = cart.map(i =>
        i.id === product.id
          ? { ...i, qty: (i.qty || 1) + 1 }
          : i
      );
    } else {
      newCart = [...cart, { ...product, qty: 1 }];
    }
    setCart(newCart);
    await saveCart(newCart);
  };

  const removeFromCart = async (id) => {
    const newCart = cart.filter(i => i.id !== id);
    setCart(newCart);
    await saveCart(newCart);
  };

  const clearCart = async () => {
    setCart([]);
    await saveCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}
