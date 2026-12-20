// Firebase initialization wrapper
import { initializeApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Ensure auth persistence is set to browser local so users remain signed in across reloads
try {
  setPersistence(auth, browserLocalPersistence).catch((e) => {
    // ignore persistence errors in environments where local persistence isn't available
    console.warn('Could not set auth persistence:', e);
  });
} catch (e) {
  console.warn('Auth persistence setup error:', e);
}
const db = getFirestore(app);

export { app, auth, db };
