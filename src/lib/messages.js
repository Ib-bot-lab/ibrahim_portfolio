import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp } from 'firebase/firestore'
import { db, isFirebaseReady } from './firebase'
import { site } from '../data/site'

/** Save a contact-form message to Firestore, or fall back to the mail app. */
export async function sendMessage({ name, email, budget, message }) {
  if (!isFirebaseReady) {
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})${budget ? `\nBudget: ${budget}` : ''}`)
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('New project inquiry')}&body=${body}`
    return 'mailto'
  }
  await addDoc(collection(db, 'messages'), {
    name: name.slice(0, 120),
    email: email.slice(0, 200),
    budget: (budget || '').slice(0, 60),
    message: message.slice(0, 5000),
    createdAt: serverTimestamp(),
  })
  return 'saved'
}

export async function fetchMessages() {
  const snap = await getDocs(query(collection(db, 'messages'), orderBy('createdAt', 'desc')))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export function deleteMessage(id) {
  return deleteDoc(doc(db, 'messages', id))
}
