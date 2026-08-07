import * as admin from 'firebase-admin';

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY;

const cleanPrivateKey = (key: string): string => {
  let cleaned = key.trim();
  if (cleaned.startsWith('"') && cleaned.endsWith('"')) {
    cleaned = cleaned.slice(1, -1);
  }
  if (cleaned.startsWith("'") && cleaned.endsWith("'")) {
    cleaned = cleaned.slice(1, -1);
  }
  return cleaned.replace(/\\n/g, '\n');
};

if (!admin.apps.length) {
  if (projectId && clientEmail && privateKey) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey: cleanPrivateKey(privateKey),
      }),
      databaseURL: `https://${projectId}-default-rtdb.europe-west1.firebasedatabase.app`,
    });
  } else {
    // If running in development without full service account credentials,
    // print a warning instead of crashing on module load.
    console.warn('Firebase Admin SDK environment variables are missing.');
  }
}

export const adminDb = admin.firestore();
export const adminAuth = admin.auth();
export { admin };
