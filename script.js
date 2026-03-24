// ============================================================
// FILE: frontend/script.js
// PURPOSE: Shared utility functions used across pages
// ============================================================

// ── FORMAT DATE ──────────────────────────────────────────────
// Converts ISO date string to readable format: "Jan 15, 2024"
export function formatDate(isoString) {
  if (!isoString) return "—";
  const date = new Date(isoString);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

// ── BLOOD GROUP COMPATIBILITY ────────────────────────────────
// Returns array of blood groups that a given group can receive from
export function getCompatibleDonors(recipientGroup) {
  const compatibilityMap = {
    "A+":  ["A+", "A-", "O+", "O-"],
    "A-":  ["A-", "O-"],
    "B+":  ["B+", "B-", "O+", "O-"],
    "B-":  ["B-", "O-"],
    "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"], // universal receiver
    "AB-": ["A-", "B-", "AB-", "O-"],
    "O+":  ["O+", "O-"],
    "O-":  ["O-"] // universal donor
  };
  return compatibilityMap[recipientGroup] || [];
}

// ── VALIDATE PHONE ────────────────────────────────────────────
// Returns true if phone is a valid 10-digit Indian mobile number
export function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

// ── SHOW TOAST ────────────────────────────────────────────────
// Shows a temporary toast notification (optional use)
export function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: ${type === "success" ? "#27ae60" : "#c0392b"};
    color: white;
    padding: 12px 20px;
    border-radius: 10px;
    font-weight: 600;
    font-size: 0.92rem;
    z-index: 9999;
    box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    animation: slideIn 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ── CAPITALIZE FIRST LETTER ───────────────────────────────────
export function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}
