import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAb0y9_YOnMPdhLHhhfBSIHC7HWqfpN1_I",
  authDomain: "kaghed-store.firebaseapp.com",
  projectId: "kaghed-store",
  storageBucket: "kaghed-store.firebasestorage.app",
  messagingSenderId: "1007336352704",
  appId: "1:1007336352704:web:e4f55767077d43cdea7625",
  measurementId: "G-GH5K7H53N3"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);