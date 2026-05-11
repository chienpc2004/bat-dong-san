import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

// We prefer to use environment variables for the service account
// You should download your service account JSON from Firebase Console
// and set the path in GOOGLE_APPLICATION_CREDENTIALS or provide the fields below

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT 
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : null;

if (serviceAccount && serviceAccount.private_key) {
  serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
}

if (serviceAccount) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    console.log('✅ Firebase Admin initialized successfully.');
  } catch (error) {
    console.error('❌ Failed to initialize Firebase Admin with serviceAccount:', error);
    // Fallback to default initialization if possible
    try { admin.initializeApp(); } catch (e) {}
  }
} else {
  // Fallback for local development if GOOGLE_APPLICATION_CREDENTIALS is set
  try {
    admin.initializeApp();
    console.log('✅ Firebase Admin initialized with default credentials.');
  } catch (error) {
    console.warn('⚠️ Firebase Admin could not be initialized. Please check FIREBASE_SERVICE_ACCOUNT env var.');
  }
}

export const firebaseAdmin = admin;
