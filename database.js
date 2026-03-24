// ============================================================
// FILE: backend/database.js
// PURPOSE: All Firestore database read/write operations
// ============================================================

import { db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  Timestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ── HOSPITAL ALLOCATION LOGIC ────────────────────────────────
// Maps location → assigned hospital
export function getHospital(location) {
  const hospitalMap = {
    "Vasai":      "Platinum Hospital",
    "Virar":      "Sanjeevani Hospital",
    "Nalasopara": "Riddhi Vinayak Hospital"
  };
  return hospitalMap[location] || "General Hospital";
}

// ── SAVE DONOR PROFILE ───────────────────────────────────────
// Saves/updates a donor's information in Firestore
export async function saveDonorProfile(uid, data) {
  try {
    const hospital = getHospital(data.location);
    await setDoc(doc(db, "donors", uid), {
      ...data,
      uid: uid,
      assignedHospital: hospital,
      updatedAt: new Date().toISOString()
    });
    return { success: true, hospital };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ── GET DONOR PROFILE ────────────────────────────────────────
export async function getDonorProfile(uid) {
  try {
    const docSnap = await getDoc(doc(db, "donors", uid));
    if (docSnap.exists()) {
      return { success: true, data: docSnap.data() };
    }
    return { success: false, error: "No profile found" };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ── SUBMIT RECEIVER REQUEST ──────────────────────────────────
// Adds a new blood request from a receiver
export async function submitRequest(uid, data) {
  try {
    const hospital = getHospital(data.location);
    const docRef = await addDoc(collection(db, "requests"), {
      ...data,
      uid: uid,
      assignedHospital: hospital,
      status: "Pending",
      createdAt: new Date().toISOString(),
      timestamp: Timestamp.now()
    });
    return { success: true, hospital, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ── GET RECEIVER'S REQUESTS ──────────────────────────────────
export async function getMyRequests(uid) {
  try {
    const q = query(
      collection(db, "requests"),
      where("uid", "==", uid)
    );
    const snapshot = await getDocs(q);
    const requests = [];
    snapshot.forEach((doc) => {
      requests.push({ id: doc.id, ...doc.data() });
    });
    // Sort by newest first
    requests.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return { success: true, data: requests };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ── FIND MATCHING DONORS ─────────────────────────────────────
// Finds donors whose blood group matches what receiver needs
export async function findMatchingDonors(bloodGroup) {
  try {
    const q = query(
      collection(db, "donors"),
      where("bloodGroup", "==", bloodGroup),
      where("available", "==", true)
    );
    const snapshot = await getDocs(q);
    const donors = [];
    snapshot.forEach((doc) => {
      donors.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: donors };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ── GET ALL DONORS (Admin) ───────────────────────────────────
export async function getAllDonors() {
  try {
    const snapshot = await getDocs(collection(db, "donors"));
    const donors = [];
    snapshot.forEach((doc) => donors.push({ id: doc.id, ...doc.data() }));
    return { success: true, data: donors };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ── GET ALL REQUESTS (Admin) ─────────────────────────────────
export async function getAllRequests() {
  try {
    const snapshot = await getDocs(collection(db, "requests"));
    const requests = [];
    snapshot.forEach((doc) => requests.push({ id: doc.id, ...doc.data() }));
    requests.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return { success: true, data: requests };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
