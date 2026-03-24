// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_Y-cNe9veuBIJtq9TK8-X0TOqfg2764w",
  authDomain: "blood-donation-1edb2.firebaseapp.com",
  projectId: "blood-donation-1edb2",
  storageBucket: "blood-donation-1edb2.firebasestorage.app",
  messagingSenderId: "757710392656",
  appId: "1:757710392656:web:cecd728ab1c06753a8f055",
  measurementId: "G-ZB2472Y4G2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Authentication
const auth = getAuth(app);

// Initialize Firestore Database
const db = getFirestore(app);

// Export so other files can use auth and db
export { auth, db };
