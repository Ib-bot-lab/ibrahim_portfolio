import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { importSampleProjects, removeProject, updateProject, useProjects } from '../lib/projects'
import { deleteMessage, fetchMessages } from '../lib/messages'
import ProjectEditor from '../components/admin/ProjectEditor'
import Cover from '../components/Cover'

function Messages() {
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchMessages()
      .then(setItems)
      .catch((e) => setError(e.message))
  }, [])

  if (error) return <p className="form__error">{error}</p>
  if (!items) return <p className="muted">Loading messagesâ€¦</p>
  if (!items.length) return <p className="muted">No messages yet.</p>

  return (
    <div className="msgs">
      {items.map((m) => (
        <motion.div layout key={m.id} className="msg" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="msg__head">
            <strong>{m.name}</strong>
            <a href={`mailto:${m.email}`}>{m.email}</a>
            {m.budget && <span className="tag">{m.budget}</span>}
            <small>{m.createdAt?.toDate?.().toLocaleString()}</small>
          </div>
          <p>{m.message}</p>
          <button
            className="link-danger"
            onClick={async () => {
              if (!confirm('Delete this message?')) return
              await deleteMessage(m.id)
              setItems((list) => list.filter((x) => x.id !== m.id))
            }}
          >
            Delete
          </button>
        </motion.div>
      ))}
    </div>
  )
}

export default function Admin() {
  const { user, logout } = useAuth()
  const { projects, loading, error } = useProjects()
  const [editing, setEditing] = useState(null) // null | 'new' | project
  const [tab, setTab] = useState('projects')
  const [busy, setBusy] = useState(false)

  const nextOrder = projects.reduce((m, p) => Math.max(m, Number(p.order) || 0), 0) + 1

  const del = async (p) => {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return
    await removeProject(p.id)
  }

  const toggleFeatured = (p) => updateProject(p.id, { ...p, featured: !p.featured })

  return (
    <main className="admin">
      <aside className="admin__side">
        <Link to="/" className="nav__logo">
          <span className="nav__mark">i</span>
          <span>Admin</span>
        </Link>
        <nav>
          <button className={tab === 'projects' ? 'is-active' : ''} onClick={() => setTab('projects')}>
            Projects <span>{projects.length}</span>
          </button>
          <button className={tab === 'messages' ? 'is-active' : ''} onClick={() => setTab('messages')}>
            Messages
          </button>
        </nav>
        <div className="admin__user">
          <small>Signed in as</small>
          <span>{user?.email}</span>
          <button className="btn btn--outline btn--sm" onClick={logout}>
            Sign out
          </button>
          <Link to="/" className="link-arrow">
            View site <span>â†—</span>
          </Link>
        </div>
      </aside>

      <section className="admin__main">
        {tab === 'projects' ? (
          <>
            <div className="admin__head">
              <div>
                <h1>Projects</h1>
                <p className="muted">Add, edit and feature the work shown on your portfolio.</p>
              </div>
              <button className="btn btn--gold" onClick={() => setEditing('new')}>
                + New project
              </button>
            </div>

            {error && <p className="form__error">{error.message}</p>}
            {loading && <p className="muted">Loadingâ€¦</p>}

            {!loading && projects.length === 0 && (
              <div className="empty">
                <h3>No projects yet</h3>
                <p className="muted">Create your first project, or import the sample projects to get started.</p>
                <div className="empty__actions">
                  <button className="btn btn--gold" onClick={() => setEditing('new')}>
                    + New project
                  </button>
                  <button
                    className="btn btn--outline"
                    disabled={busy}
                    onClick={async () => {
                      setBusy(true)
                      await importSampleProjects()
                      setBusy(false)
                    }}
                  >
                    {busy ? 'Importingâ€¦' : 'Import sample projects'}
                  </button>
                </div>
              </div>
            )}

            <div className="a-list">
              <AnimatePresence>
                {projects.map((p) => (
                  <motion.div
                    layout
                    key={p.id}
                    className="a-item"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                  >
                    <div className="a-item__thumb">
                      <Cover project={p} width={300} />
                    </div>
                    <div className="a-item__info">
                      <h3>
                        {p.title} {p.featured && <span className="tag tag--gold">Featured</span>}
                      </h3>
                      <p className="muted">{p.shortDescription}</p>
                      <small>
                        {p.category} Â· {p.year} Â· order {p.order} Â· /projects/{p.slug}
                      </small>
                    </div>
                    <div className="a-item__actions">
                      <button className="btn btn--outline btn--sm" onClick={() => toggleFeatured(p)}>
                        {p.featured ? 'Unfeature' : 'Feature'}
                      </button>
                      <button className="btn btn--outline btn--sm" onClick={() => setEditing(p)}>
                        Edit
                      </button>
                      <button className="btn btn--danger btn--sm" onClick={() => del(p)}>
                        Delete
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <>
            <div className="admin__head">
              <div>
                <h1>Messages</h1>
                <p className="muted">Inquiries sent through the contact form.</p>
              </div>
            </div>
            <Messages />
          </>
        )}
      </section>

      <AnimatePresence>
        {editing && (
          <ProjectEditor
            key={editing === 'new' ? 'new' : editing.id}
            project={editing === 'new' ? null : editing}
            nextOrder={nextOrder}
            onClose={() => setEditing(null)}
          />
        )}
      </AnimatePresence>
    </main>
  )
}
