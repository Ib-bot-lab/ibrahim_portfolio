import { useEffect, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { db, isFirebaseReady } from './firebase'
import { sampleProjects } from '../data/projects'

const COL = 'projects'
let cache = null
const listeners = new Set()

export function slugify(text = '') {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export async function fetchProjects() {
  if (!isFirebaseReady) return sampleProjects
  const snap = await getDocs(query(collection(db, COL), orderBy('order', 'asc')))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

async function refresh() {
  cache = await fetchProjects()
  listeners.forEach((fn) => fn(cache))
  return cache
}

/** React hook: all projects, cached across pages. */
export function useProjects() {
  const [projects, setProjects] = useState(cache)
  const [error, setError] = useState(null)

  useEffect(() => {
    listeners.add(setProjects)
    if (!cache) refresh().catch((e) => setError(e))
    return () => listeners.delete(setProjects)
  }, [])

  return { projects: projects || [], loading: !projects && !error, error }
}

function clean(data) {
  return {
    title: data.title?.trim() || 'Untitled',
    slug: slugify(data.slug || data.title),
    shortDescription: data.shortDescription || '',
    description: data.description || '',
    category: data.category || 'Web App',
    tech: data.tech || [],
    role: data.role || '',
    client: data.client || '',
    year: data.year || '',
    duration: data.duration || '',
    liveUrl: data.liveUrl || '',
    githubUrl: data.githubUrl || '',
    cover: data.cover || '',
    gallery: data.gallery || [],
    accent: Number(data.accent) || 28,
    featured: Boolean(data.featured),
    order: Number(data.order) || 0,
  }
}

export async function createProject(data) {
  await addDoc(collection(db, COL), { ...clean(data), createdAt: serverTimestamp(), updatedAt: serverTimestamp() })
  return refresh()
}

export async function updateProject(id, data) {
  await updateDoc(doc(db, COL, id), { ...clean(data), updatedAt: serverTimestamp() })
  return refresh()
}

export async function removeProject(id) {
  await deleteDoc(doc(db, COL, id))
  return refresh()
}

export async function importSampleProjects() {
  for (const p of sampleProjects) {
    // eslint-disable-next-line no-unused-vars
    const { id, ...rest } = p
    await addDoc(collection(db, COL), { ...clean(rest), createdAt: serverTimestamp(), updatedAt: serverTimestamp() })
  }
  return refresh()
}

export const reloadProjects = refresh
