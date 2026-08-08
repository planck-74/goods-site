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
    // Initialize default/placeholder app so admin.firestore() and admin.auth() won't throw on import when env variables are not yet populated
    console.warn('Firebase Admin SDK environment variables are missing. Initializing with default app options.');
    admin.initializeApp({
      projectId: projectId || 'demo-app',
    });
  }
}

export const adminDb = admin.firestore();
export const adminAuth = admin.auth();
export { admin };
