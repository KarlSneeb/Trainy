
// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDO9PDQyWG_7nqWnkX8rdLaeMoU1w-2WKQ",
  authDomain: "trainy-a4ef3.firebaseapp.com",
  projectId: "trainy-a4ef3",
  storageBucket: "trainy-a4ef3.firebasestorage.app",
  messagingSenderId: "18200982330",
  appId: "1:18200982330:web:8cab285dde73bf55f3d603",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
