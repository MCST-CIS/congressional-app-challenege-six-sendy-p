// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCoDodUbAPzT0-dwV_MHuFUPVGARYbPCIw",
  authDomain: "mcst-as.firebaseapp.com",
  databaseURL: "https://mcst-as-default-rtdb.firebaseio.com",
  projectId: "mcst-as",
  storageBucket: "mcst-as.firebasestorage.app",
  messagingSenderId: "240372662155",
  appId: "1:240372662155:web:1ebf465cf1c557f560398e",
  measurementId: "G-EF7MLZLNS1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// export Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);