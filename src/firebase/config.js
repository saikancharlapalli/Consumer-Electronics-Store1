/* global __firebase_config, __app_id, __initial_auth_token */
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const envKey = import.meta.env.VITE_FIREBASE_API_KEY;
const hasRealEnvConfig = Boolean(envKey && envKey !== 'demo-key');
const hasGlobalConfig = typeof __firebase_config !== 'undefined';

export const isFirebaseConfigured = hasGlobalConfig || hasRealEnvConfig;

const envConfig = hasRealEnvConfig
  ? {
      apiKey: envKey,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID
    }
  : null;

const firebaseConfig = hasGlobalConfig
  ? JSON.parse(__firebase_config)
  : envConfig || {
      apiKey: 'demo-key',
      authDomain: 'demo.firebaseapp.com',
      projectId: 'demo-project'
    };

export const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const appId =
  typeof __app_id !== 'undefined'
    ? __app_id
    : import.meta.env.VITE_APP_ID || 'krishna-hardware-v1';

export const initialAuthToken =
  typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

export const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
