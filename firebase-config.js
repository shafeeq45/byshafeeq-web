// firebase-config.js — Inisialisasi Firebase Web Modular SDK v11 (CDN gstatic.com)
// 100% statis tanpa npm/bundler untuk GitHub Pages.

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBSDDe3IlP-WBQdMTbU69XKsfl0q45eGx0",
  authDomain: "byshafeeq-web.firebaseapp.com",
  projectId: "byshafeeq-web",
  storageBucket: "byshafeeq-web.firebasestorage.app",
  messagingSenderId: "714849041630",
  appId: "1:714849041630:web:dd23ae695629ab9b5a164f",
  measurementId: "G-ENJS378YP4",
};

export const ADMIN_EMAIL = "fakihnuh475@gmail.com";

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export const db = getFirestore(app);
export const storeDocRef = doc(db, "site", "store");

export {
  doc,
  getDoc,
  setDoc,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
};
