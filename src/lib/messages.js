import { isFirebaseReady, loadFirestore } from './firebase'
import { site } from '../data/site'

/** Save a contact-form message to Firestore, or fall back to the mail app. */
export async function sendMessage({ name, email, budget, message }) {
  if (!isFirebaseReady) {
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})${budget ? `\nBudget: ${budget}` : ''}`)
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('New project inquiry')}&body=${body}`
    return 'mailto'
  }
  const { db, fs } = await loadFirestore()
  await fs.addDoc(fs.collection(db, 'messages'), {
    name: name.slice(0, 120),
    email: email.slice(0, 200),
    budget: (budget || '').slice(0, 60),
    message: message.slice(0, 5000),
    createdAt: fs.serverTimestamp(),
  })
  return 'saved'
}

export async function fetchMessages() {
  const { db, fs } = await loadFirestore()
  const snap = await fs.getDocs(fs.query(fs.collection(db, 'messages'), fs.orderBy('createdAt', 'desc')))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function deleteMessage(id) {
  const { db, fs } = await loadFirestore()
  return fs.deleteDoc(fs.doc(db, 'messages', id))
}
