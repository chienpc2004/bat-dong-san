import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD66yQwr7aEWDAe1fZ1b0MfVsz-eSAr7Hk",
  authDomain: "homeos-bds-65081.firebaseapp.com",
  projectId: "homeos-bds-65081",
  storageBucket: "homeos-bds-65081.firebasestorage.app",
  messagingSenderId: "324054198249",
  appId: "1:324054198249:web:83e44e5bb844a5ab900d78",
  measurementId: "G-8SMXNGGPG2"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});
export const db = getFirestore(app);
