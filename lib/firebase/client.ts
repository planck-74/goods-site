import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Helper function to check if firebase config has minimum required fields
function getFirebaseApp() {
  const existingApps = getApps();
  if (existingApps.length > 0) {
    return existingApps[0];
  }

  // Provide fallback empty string values so initializeApp won't fail unexpectedly if env vars are missing during build/dev
  const config = {
    apiKey: firebaseConfig.apiKey || 'demo-key',
    authDomain: firebaseConfig.authDomain || 'demo-app.firebaseapp.com',
    projectId: firebaseConfig.projectId || 'demo-app',
    storageBucket: firebaseConfig.storageBucket || 'demo-app.appspot.com',
    messagingSenderId: firebaseConfig.messagingSenderId || '123456789',
    appId: firebaseConfig.appId || '1:123456789:web:123456789',
  };

  return initializeApp(config);
}

const app = getFirebaseApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
