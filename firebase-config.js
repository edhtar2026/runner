// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// GANTIKAN DENGAN CONFIG ANDA SENDIRI
const firebaseConfig = {
  apiKey: "AIzaSyBZEVPUdIyLSDxStzFxht4Lp2aTG4tNXBQ",  // <-- GANTI
  authDomain: "e-runner-system-1bced.firebaseapp.com",  // <-- GANTI
  projectId: "e-runner-system-1bced",  // <-- GANTI
  storageBucket: "e-runner-system-1bced.firebasestorage.app",  // <-- GANTI
  messagingSenderId: "868610989456",  // <-- GANTI
  appId: "1:868610989456:web:f7f6d7446633bf3da8a715"  // <-- GANTI
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };