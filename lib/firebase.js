import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDOR3lBQWPINSd13jboDDrAcjCTLaPO2qc",
  authDomain: "secondmart-panel.firebaseapp.com",
  projectId: "secondmart-panel",
  storageBucket: "secondmart-panel.firebasestorage.app",
  messagingSenderId: "610491202562",
  appId: "1:610491202562:web:d846f331acbdebfd41bb1b",
  measurementId: "G-XZ5048GLPP"
};

// Initialize Firebase (singleton pattern for Next.js SSR/client)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
