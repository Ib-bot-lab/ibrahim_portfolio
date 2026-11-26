const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// The site works without Firebase (it shows placeholder projects).
export const isFirebaseReady = Boolean(config.apiKey && config.projectId)

/*
 * Firebase is big (~600KB). It is loaded on demand in separate chunks
 * so the first page paint on phones is not blocked by it.
 */
let appPromise = null
function loadApp() {
  if (!appPromise) appPromise = import('firebase/app').then(({ initializeApp }) => initializeApp(config))
  return appPromise
}

let firestorePromise = null
/** Resolves with { db, fs } where fs is the firebase/firestore module. */
export function loadFirestore() {
  if (!firestorePromise) {
    firestorePromise = Promise.all([loadApp(), import('firebase/firestore')]).then(([app, fs]) => ({
      db: fs.getFirestore(app),
      fs,
    }))
  }
  return firestorePromise
}

let authPromise = null
/** Resolves with { auth, fa } where fa is the firebase/auth module. */
export function loadAuth() {
  if (!authPromise) {
    authPromise = Promise.all([loadApp(), import('firebase/auth')]).then(([app, fa]) => ({
      auth: fa.getAuth(app),
      fa,
    }))
  }
  return authPromise
}
