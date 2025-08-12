import { initializeApp } from "firebase/app";
import { getFirestore, doc, collection, getDoc, updateDoc, onSnapshot, Timestamp } from "firebase/firestore";

const prod = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(prod);
const db = getFirestore(app);

export default function useFirebase() {
    return { app, db, doc, collection, getDoc, updateDoc, onSnapshot, Timestamp };
}
