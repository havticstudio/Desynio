import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyALJd53_DAPEZdq_gYX79kw03MCuSyDN20",
  authDomain: "desynio.firebaseapp.com",
  projectId: "desynio",
  storageBucket: "desynio.firebasestorage.app",
  messagingSenderId: "314398612134",
  appId: "1:314398612134:web:1ada9352aba1d804da7267",
  measurementId: "G-C2LMZ1TYJK"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

// Analytics (safely check browser support)
export let analytics = null;
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {});
}

export default app;
