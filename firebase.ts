// Import the functions you need from the SDKs you need
import { initializeApp,getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAnmbB4UaxWADWx2nJFNmenKJ8JahdbLxw",
  authDomain: "notion-b9c1c.firebaseapp.com",
  projectId: "notion-b9c1c",
  storageBucket: "notion-b9c1c.firebasestorage.app",
  messagingSenderId: "538515450599",
  appId: "1:538515450599:web:f6f2083d124e82fabd1042",
  measurementId: "G-SR8FZRDVT9"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };