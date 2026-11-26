import { createContext, useContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { isFirebaseReady, loadAuth } from '../lib/firebase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(!isFirebaseReady)
  // Only load Firebase Auth once someone opens the admin area
  const needsAuth = useLocation().pathname.startsWith('/admin')
  const [started, setStarted] = useState(false)
  if (needsAuth && !started) setStarted(true)

  useEffect(() => {
    if (!isFirebaseReady || !started) return
    let unsub = () => {}
    let alive = true
    loadAuth().then(({ auth, fa }) => {
      if (!alive) return
      unsub = fa.onAuthStateChanged(auth, (u) => {
        setUser(u)
        setReady(true)
      })
    })
    return () => {
      alive = false
      unsub()
    }
  }, [started])

  const login = async (email, password) => {
    const { auth, fa } = await loadAuth()
    return fa.signInWithEmailAndPassword(auth, email, password)
  }
  const logout = async () => {
    const { auth, fa } = await loadAuth()
    return fa.signOut(auth)
  }

  return <AuthContext.Provider value={{ user, ready, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
