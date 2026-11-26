import { useState } from 'react'
import { motion } from 'framer-motion'
import ImageUpload from './ImageUpload'
import Cover from '../Cover'
import { createProject, slugify, updateProject } from '../../lib/projects'

const empty = {
  title: '',
  slug: '',
  shortDescription: '',
  description: '',
  category: 'Web App',
  tech: [],
  role: '',
  client: '',
  year: String(new Date().getFullYear()),
  duration: '',
  liveUrl: '',
  githubUrl: '',
  cover: '',
  gallery: [],
  accent: 28,
  featured: false,
  order: 0,
}

const categories = ['Web App', 'Mobile', 'AI', 'Back-end', 'Design', 'Open Source', 'Other']

export default function ProjectEditor({ project, nextOrder, onClose }) {
  const [data, setData] = useState(() => ({ ...empty, order: nextOrder, ...(project || {}) }))
  const [slugTouched, setSlugTouched] = useState(Boolean(project))
  const [techInput, setTechInput] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) =>
    setData((d) => {
      const next = { ...d, [k]: v }
      if (k === 'title' && !slugTouched) next.slug = slugify(v)
      return next
    })

  const addTech = () => {
    const items = techInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
    if (items.length) set('tech', [...new Set([...data.tech, ...items])])
    setTechInput('')
  }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      if (project?.id) await updateProject(project.id, data)
      else await createProject(data)
      onClose(true)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  const f = (k) => ({ value: data[k] ?? '', onChange: (e) => set(k, e.target.value) })

  return (
    <motion.div className="editor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.form
        className="editor__panel"
        onSubmit={save}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="editor__head">
          <h2>{project ? 'Edit project' : 'New project'}</h2>
          <button type="button" className="icon-btn" onClick={() => onClose(false)}>
            ✕
          </button>
        </div>

        <div className="editor__body">
          <section className="editor__section">
            <h3>Basics</h3>
            <div className="a-grid">
              <label className="a-field">
                <small>Title *</small>
                <input required {...f('title')} placeholder="e.g. Orbit AI" />
              </label>
              <label className="a-field">
                <small>URL slug</small>
                <input
                  value={data.slug}
                  onChange={(e) => {
                    setSlugTouched(true)
                    set('slug', slugify(e.target.value))
                  }}
                  placeholder="orbit-ai"
                />
              </label>
            </div>
            <label className="a-field">
              <small>Short description (card)</small>
              <input {...f('shortDescription')} maxLength={160} placeholder="One sentence that sells it." />
            </label>
            <label className="a-field">
              <small>Full description (blank line = new paragraph)</small>
              <textarea rows={8} {...f('description')} placeholder="The problem, what you built, how, and the results…" />
            </label>
          </section>

          <section className="editor__section">
            <h3>Details</h3>
            <div className="a-grid">
              <label className="a-field">
                <small>Category</small>
                <select {...f('category')}>
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="a-field">
                <small>Your role</small>
                <input {...f('role')} placeholder="Lead Engineer" />
              </label>
              <label className="a-field">
                <small>Client</small>
                <input {...f('client')} placeholder="Company name" />
              </label>
              <label className="a-field">
                <small>Year</small>
                <input {...f('year')} placeholder="2025" />
              </label>
              <label className="a-field">
                <small>Duration</small>
                <input {...f('duration')} placeholder="3 months" />
              </label>
              <label className="a-field">
                <small>Display order</small>
                <input type="number" {...f('order')} />
              </label>
            </div>

            <div className="a-field">
              <small>Tech stack</small>
              <div className="tech-input">
                {data.tech.map((t) => (
                  <span key={t} className="tag tag--removable" onClick={() => set('tech', data.tech.filter((x) => x !== t))}>
                    {t} ✕
                  </span>
                ))}
                <input
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ',') {
                      e.preventDefault()
                      addTech()
                    }
                  }}
                  onBlur={addTech}
                  placeholder="Type & press Enter"
                />
              </div>
            </div>

            <label className="a-check">
              <input type="checkbox" checked={data.featured} onChange={(e) => set('featured', e.target.checked)} />
              <span>Featured on the home page</span>
            </label>
          </section>

          <section className="editor__section">
            <h3>Links</h3>
            <div className="a-grid">
              <label className="a-field">
                <small>Live URL</small>
                <input type="url" {...f('liveUrl')} placeholder="https://…" />
              </label>
              <label className="a-field">
                <small>GitHub URL</small>
                <input type="url" {...f('githubUrl')} placeholder="https://github.com/…" />
              </label>
            </div>
          </section>

          <section className="editor__section">
            <h3>Images</h3>
            <ImageUpload label="Cover image" value={data.cover} onChange={(v) => set('cover', v)} />
            {!data.cover && (
              <label className="a-field">
                <small>No cover? Pick a colour for the generated artwork: hue {data.accent}</small>
                <input type="range" min="0" max="60" value={data.accent} onChange={(e) => set('accent', Number(e.target.value))} />
                <div className="editor__preview">
                  <Cover project={{ ...data, title: data.title || 'Preview' }} />
                </div>
              </label>
            )}
            <ImageUpload label="Gallery (screenshots)" value={data.gallery} onChange={(v) => set('gallery', v)} multiple />
          </section>
        </div>

        <div className="editor__foot">
          {error && <p className="form__error">{error}</p>}
          <button type="button" className="btn btn--outline" onClick={() => onClose(false)}>
            Cancel
          </button>
          <button className="btn btn--gold" disabled={saving}>
            {saving ? 'Saving…' : project ? 'Save changes' : 'Publish project'}
          </button>
        </div>
      </motion.form>
    </motion.div>
  )
}
