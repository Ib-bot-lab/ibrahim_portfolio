import { useEffect, useState } from 'react'
import { isFirebaseReady, loadFirestore } from './firebase'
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
  const { db, fs } = await loadFirestore()
  const snap = await fs.getDocs(fs.query(fs.collection(db, COL), fs.orderBy('order', 'asc')))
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
  const { db, fs } = await loadFirestore()
  await fs.addDoc(fs.collection(db, COL), { ...clean(data), createdAt: fs.serverTimestamp(), updatedAt: fs.serverTimestamp() })
  return refresh()
}

export async function updateProject(id, data) {
  const { db, fs } = await loadFirestore()
  await fs.updateDoc(fs.doc(db, COL, id), { ...clean(data), updatedAt: fs.serverTimestamp() })
  return refresh()
}

export async function removeProject(id) {
  const { db, fs } = await loadFirestore()
  await fs.deleteDoc(fs.doc(db, COL, id))
  return refresh()
}

export async function importSampleProjects() {
  const { db, fs } = await loadFirestore()
  for (const p of sampleProjects) {
    // eslint-disable-next-line no-unused-vars
    const { id, ...rest } = p
    await fs.addDoc(fs.collection(db, COL), { ...clean(rest), createdAt: fs.serverTimestamp(), updatedAt: fs.serverTimestamp() })
  }
  return refresh()
}

export const reloadProjects = refresh
