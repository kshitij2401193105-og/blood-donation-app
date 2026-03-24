// ============================================================
// FILE: backend/auth.js
// PURPOSE: Handles Firebase Authentication (Login & Signup)
// ============================================================

import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ── SIGNUP ──────────────────────────────────────────────────
// Creates a new user account and saves their role (donor/receiver) to Firestore
export async function signUp(email, password, role, name) {
  try {
    // Create the user account in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Save extra user info (name, role) to Firestore "users" collection
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      email: email,
      name: name,
      role: role, // "donor" or "receiver"
      createdAt: new Date().toISOString()
    });

    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ── LOGIN ───────────────────────────────────────────────────
// Signs in existing user and returns their role for redirect
export async function login(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Fetch user's role from Firestore
    const userDoc = await getDoc(doc(db, "users", user.uid));
    if (userDoc.exists()) {
      const data = userDoc.data();
      return { success: true, user, role: data.role, name: data.name };
    } else {
      return { success: false, error: "User data not found." };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ── LOGOUT ──────────────────────────────────────────────────
export async function logout() {
  await signOut(auth);
  localStorage.clear();
  window.location.href = "./index.html";
}

// ── AUTH STATE LISTENER ──────────────────────────────────────
// Call this on dashboard pages to check if user is logged in
export function checkAuth(callback) {
  onAuthStateChanged(auth, (user) => {
    callback(user);
  });
}
