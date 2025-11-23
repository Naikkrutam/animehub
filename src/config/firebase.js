// src/config/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBig4qoW744zO2NpT9F2CrG9qNtP5VfNAA",
  authDomain: "my-project-81b78.firebaseapp.com",
  projectId: "my-project-81b78",
  storageBucket: "my-project-81b78.firebasestorage.app",
  messagingSenderId: "787388500479",
  appId: "1:787388500479:web:aee39e260da38bef1ebfca",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); 