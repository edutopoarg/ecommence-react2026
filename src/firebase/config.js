import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCfqLm314U6380IJ2W9Vmkjo8rAX6yE-8k",
  authDomain: "soraya-de-la-huerta.firebaseapp.com",
  projectId: "soraya-de-la-huerta",
  storageBucket: "soraya-de-la-huerta.firebasestorage.app",
  messagingSenderId: "734319232755",
  appId: "1:734319232755:web:4d649554ea4789f4595986"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);