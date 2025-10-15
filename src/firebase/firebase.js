// src/firebase/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAEonhV_jV3yg5ZjILsJzkov-p2VyHWN3Y",
  authDomain: "e-commerce-71127.firebaseapp.com",
  projectId: "e-commerce-71127",
  storageBucket: "e-commerce-71127.firebasestorage.app",
  messagingSenderId: "485734526787",
  appId: "1:485734526787:web:6687dace17d8c3a5f689f6",
  measurementId: "G-CC4NQ6B41G"
};

const app = initializeApp(firebaseConfig);

// Auth instance
export const auth = getAuth(app);
// Firestore DB instance
export const db = getFirestore(app);

export default app;
