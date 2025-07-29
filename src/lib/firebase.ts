import { initializeApp, getApps, getApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyA3xFN9DS0fAgxNIzCDiI-d5qXHBaEy1nQ",
  authDomain: "soul-stretch-c2om0.firebaseapp.com",
  projectId: "soul-stretch-c2om0",
  storageBucket: "soul-stretch-c2om0.firebasestorage.app",
  messagingSenderId: "217949442258",
  appId: "1:217949442258:web:86e3dcb199dbe952a79d0b",
};

// Initialize Firebase
export const firebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();