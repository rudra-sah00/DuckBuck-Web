import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: process.env.NODE_ENV === 'production' 
    ? process.env.VITE_FIREBASE_API_KEY 
    : import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.NODE_ENV === 'production' 
    ? process.env.VITE_FIREBASE_AUTH_DOMAIN 
    : import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NODE_ENV === 'production' 
    ? process.env.VITE_FIREBASE_PROJECT_ID 
    : import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NODE_ENV === 'production' 
    ? process.env.VITE_FIREBASE_STORAGE_BUCKET 
    : import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NODE_ENV === 'production' 
    ? process.env.VITE_FIREBASE_MESSAGING_SENDER_ID 
    : import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NODE_ENV === 'production' 
    ? process.env.VITE_FIREBASE_APP_ID 
    : import.meta.env.VITE_FIREBASE_APP_ID,
  databaseURL: process.env.NODE_ENV === 'production' 
    ? process.env.VITE_FIREBASE_DATABASE_URL 
    : import.meta.env.VITE_FIREBASE_DATABASE_URL
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);