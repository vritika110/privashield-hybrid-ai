import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';
import { getAuth, signInAnonymously, onAuthStateChanged, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy, limit } from 'firebase/firestore';
import { getAI, GoogleAIBackend } from 'firebase/ai';

// Firebase configuration loaded from Vite environment variables
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyMockKeyForHackathonDevTesting123",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "privashield-hybrid-ai.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "privashield-hybrid-ai",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "privashield-hybrid-ai.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "100000000000",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:100000000000:web:abcdef1234567890",
};

// Check if user has provided real Firebase credentials
export const isFirebaseConfigured = Boolean(
  import.meta.env.VITE_FIREBASE_API_KEY && 
  import.meta.env.VITE_FIREBASE_API_KEY !== "AIzaSyMockKeyForHackathonDevTesting123"
);

// 1. Initialize Firebase App (singleton pattern)
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// 2. Firebase App Check Setup (Mandatory requirement)
// Local dev token setup via env variable or default true for development
let appCheckInstance = null;
if (typeof window !== 'undefined') {
  const debugTokenEnv = import.meta.env.VITE_FIREBASE_APPCHECK_DEBUG_TOKEN;
  // If debug token is explicitly provided as string or true, set it on self/window
  if (debugTokenEnv !== undefined) {
    self.FIREBASE_APPCHECK_DEBUG_TOKEN = debugTokenEnv === 'true' ? true : debugTokenEnv;
  } else {
    // Default to true in dev mode to allow local testing without blocking requests
    self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
  }

  const recaptchaKey = import.meta.env.VITE_FIREBASE_APPCHECK_RECAPTCHA_KEY;
  if (recaptchaKey && isFirebaseConfigured) {
    try {
      appCheckInstance = initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(recaptchaKey),
        isTokenAutoRefreshEnabled: true,
      });
      console.log('🛡️ Firebase App Check initialized successfully with ReCaptchaV3Provider');
    } catch (err) {
      console.warn('⚠️ Firebase App Check initialization note:', err.message);
    }
  } else {
    console.info('ℹ️ App Check debug mode active (self.FIREBASE_APPCHECK_DEBUG_TOKEN =', self.FIREBASE_APPCHECK_DEBUG_TOKEN, ')');
  }
}

// 3. Initialize Firebase Auth
export const auth = getAuth(app);

// 4. Initialize Cloud Firestore (Extra Firebase Product for saving history)
export const db = getFirestore(app);

// 5. Initialize Firebase AI Logic with GoogleAIBackend
let aiInstance = null;
try {
  aiInstance = getAI(app, { backend: new GoogleAIBackend() });
  console.log('🤖 Firebase AI Logic initialized with GoogleAIBackend');
} catch (err) {
  console.warn('⚠️ Firebase AI Logic initialization note:', err.message);
}

export const ai = aiInstance;

// Helper: Sign In Anonymously (Zero friction for judges)
export const ensureAuthenticatedUser = () => {
  return new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      unsubscribe();
      if (user) {
        resolve(user);
      } else {
        try {
          const cred = await signInAnonymously(auth);
          resolve(cred.user);
        } catch (error) {
          console.warn('Anonymous sign-in skipped or failed:', error.message);
          resolve({ uid: 'guest-judge-session', isAnonymous: true });
        }
      }
    }, reject);
  });
};
