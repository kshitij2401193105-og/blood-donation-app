# 🩸 BloodLink — Blood Donation & Hospital Allocation System

A complete web application for connecting blood donors with receivers,
with automatic hospital allocation based on location.

Built with: HTML · CSS · JavaScript · Firebase (Auth + Firestore)

---

## 📁 Project Structure

```
blood-donation-system/
├── frontend/
│   ├── index.html              ← Landing/Home Page
│   ├── login.html              ← Login Page
│   ├── register.html           ← Registration Page
│   ├── donor-dashboard.html    ← Donor's Dashboard
│   ├── receiver-dashboard.html ← Receiver's Dashboard
│   ├── admin-dashboard.html    ← Admin Panel
│   ├── style.css               ← All Styles
│   └── script.js               ← Shared Utilities
├── backend/
│   ├── firebase-config.js      ← ⚠️ PASTE YOUR CONFIG HERE
│   ├── auth.js                 ← Login, Signup, Logout
│   └── database.js             ← All Firestore operations
└── README.md                   ← This file
```

---

## 🚀 STEP-BY-STEP SETUP GUIDE

### STEP 1 — Create a Firebase Project

1. Go to https://console.firebase.google.com/
2. Click **"Add project"**
3. Enter a project name (e.g., `bloodlink-app`)
4. Click through and create the project

---

### STEP 2 — Enable Firebase Authentication

1. In Firebase Console, click **"Authentication"** in the left sidebar
2. Click **"Get started"**
3. Click on **"Email/Password"** under Sign-in providers
4. Toggle **"Enable"** → Click **"Save"**

---

### STEP 3 — Create Firestore Database

1. In Firebase Console, click **"Firestore Database"** in the sidebar
2. Click **"Create database"**
3. Select **"Start in test mode"** (for development)
4. Choose a server location → Click **"Done"**

---

### STEP 4 — Get Your Firebase Config

1. In Firebase Console, click the **gear icon ⚙️** → **"Project Settings"**
2. Scroll down to **"Your apps"** section
3. Click the **Web icon `</>`**
4. Enter a nickname (e.g., `bloodlink-web`) → Click **"Register app"**
5. You will see a `firebaseConfig` object like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "bloodlink-app.firebaseapp.com",
  projectId: "bloodlink-app",
  storageBucket: "bloodlink-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

6. **Copy this entire config object**

---

### STEP 5 — Paste Config into the Project

1. Open the file: `backend/firebase-config.js`
2. Find the section marked:
   ```
   // ⚠️ PASTE YOUR FIREBASE CONFIG HERE ⚠️
   ```
3. Replace the placeholder values with your actual config
4. **Save the file**

---

### STEP 6 — Set Up Firestore Security Rules (for testing)

1. In Firebase Console → **Firestore Database** → **Rules** tab
2. Replace with these rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. Click **"Publish"**

---

### STEP 7 — Run the Project

#### Option A: Using VS Code Live Server (Recommended)
1. Install the **"Live Server"** extension in VS Code
2. Right-click `frontend/index.html`
3. Click **"Open with Live Server"**
4. The app opens in your browser! 🎉

#### Option B: Direct File Opening
1. Navigate to the `frontend/` folder
2. Double-click `index.html` to open in browser
3. Note: Some browsers may block ES modules from `file://` protocol
   → Use Live Server if you see CORS errors

#### Option C: Python HTTP Server
```bash
cd blood-donation-system
python -m http.server 5500
# Open: http://localhost:5500/frontend/index.html
```

---

## 🔐 HOW TO CREATE AN ADMIN ACCOUNT

After running the project:

1. Go to `register.html` and create a **Donor** or **Receiver** account first
2. Go to Firebase Console → **Firestore Database**
3. Click the `users` collection → Find your user document
4. Click **Edit (pencil icon)** on the `role` field
5. Change `"donor"` or `"receiver"` to `"admin"`
6. Click **Update**
7. Now login at: `login.html?admin=true`
8. Click **"Login as Admin"** button

---

## 🧪 TESTING THE APP

### Test Donor Flow:
1. Register as **Donor** with email and password
2. Fill in your profile (Name, Blood Group, Location, etc.)
3. Save profile → See your assigned hospital
4. Switch to **"Receiver Requests"** tab to see matching blood needs

### Test Receiver Flow:
1. Register as **Receiver**
2. Submit a blood request with Blood Group + Location
3. See your assigned hospital
4. Go to **"Find Donors"** tab and search by blood group

### Test Admin Flow:
1. Create admin account (see above)
2. Login at `login.html?admin=true`
3. View all donors and requests in table format
4. Filter by blood group, location, urgency

---

## 🏥 HOSPITAL ALLOCATION LOGIC

| Location   | Assigned Hospital       |
|------------|-------------------------|
| Vasai      | Platinum Hospital        |
| Virar      | Sanjeevani Hospital      |
| Nalasopara | Riddhi Vinayak Hospital  |

---

## 🩸 FEATURES CHECKLIST

- ✅ Firebase Authentication (Email/Password)
- ✅ Role-based signup (Donor / Receiver)
- ✅ Donor profile form with all required fields
- ✅ Platelet donation checkbox
- ✅ Receiver blood request form
- ✅ Hospital auto-allocation by location
- ✅ Blood group matching system
- ✅ Emergency/Critical request highlighting
- ✅ Donation history display
- ✅ Admin panel with all donors & requests
- ✅ Admin filter by blood group, location, urgency
- ✅ Hospital summary view
- ✅ Responsive design (mobile-friendly)
- ✅ Real-time data from Firestore

---

## ⚠️ COMMON ERRORS & FIXES

| Error | Fix |
|-------|-----|
| `Firebase: Error (auth/configuration-not-found)` | Your Firebase config is wrong. Double-check all values in `firebase-config.js` |
| `FirebaseError: Missing or insufficient permissions` | Update Firestore security rules (see Step 6) |
| Blank page / JS not loading | Use Live Server or Python server instead of opening file directly |
| `CORS error` | Same as above — don't open via `file://`, use a local server |
| Data not saving | Check browser console (F12) for errors; ensure Firestore is in test mode |

---

## 📝 NOTES FOR SUBMISSION

- All data is stored securely in **Google Firestore**
- Authentication is handled by **Firebase Auth** (no passwords stored locally)
- The project uses **ES Modules** (`type="module"`) which require a server
- All Firebase operations are in the `/backend/` folder for clean separation
- Config is centralized in **one file only**: `firebase-config.js`

---

*Built for college submission — BloodLink 2024*
