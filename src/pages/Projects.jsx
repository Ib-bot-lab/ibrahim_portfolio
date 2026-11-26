import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import Footer from '../components/Footer'
import Cover from '../components/Cover'
import { useProjects } from '../lib/projects'

const soft = [0.22, 1, 0.36, 1]

export default function Projects() {
  const { projects, loading } = useProjects()
  const [filter, setFilter] = useState('All')
  const [view, setView] = useState('grid')
  const [hovered, setHovered] = useState(null)

  const x = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 })
  const y = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 })

  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))], [projects])
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  const onMove = (e) => {
    x.set(e.clientX)
    y.set(e.clientY)
  }

  return (
    <PageTransition>
      <PageHeader eyebrow={`( ${projects.length} projects )`} title="WORK" serif="selected projects">
        <p className="lead">A collection of products, platforms and AI systems I’ve designed and engineered.</p>
      </PageHeader>

      <section className="section container projects" onMouseMove={onMove}>
        <div className="projects__bar">
          <div className="filters">
            {categories.map((c) => (
              <button key={c} className={`filter ${filter === c ? 'is-active' : ''}`} onClick={() => setFilter(c)}>
                {filter === c && <motion.span layoutId="filter-bg" className="filter__bg" />}
                <span>{c}</span>
              </button>
            ))}
          </div>
          <div className="view-toggle">
            <button className={view === 'grid' ? 'is-active' : ''} onClick={() => setView('grid')}>
              Cards
            </button>
            <button className={view === 'list' ? 'is-active' : ''} onClick={() => setView('list')}>
              List
            </button>
          </div>
        </div>

        {loading && <p className="muted">Loading projects…</p>}

        {view === 'list' ? (
          <ul className="plist" onMouseLeave={() => setHovered(null)}>
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.li
                  layout
                  key={p.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7, ease: soft, delay: i * 0.05 }}
                  onMouseEnter={() => setHovered(p)}
                >
                  <Link to={`/projects/${p.slug}`} className="prow" data-cursor="View">
                    <span className="prow__no">{String(i + 1).padStart(2, '0')}</span>
                    <span className="prow__title">{p.title}</span>
                    <span className="prow__cat">{p.category}</span>
                    <span className="prow__year">{p.year}</span>
                    <span className="prow__arrow">↗</span>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <motion.div layout className="pgrid">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.div
                  layout
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6, ease: soft, delay: i * 0.05 }}
                >
                  <Link to={`/projects/${p.slug}`} className="pcard" data-cursor="View">
                    <div className="pcard__media">
                      <Cover project={p} width={900} />
                    </div>
                    <div className="pcard__info">
                      <h3>{p.title}</h3>
                      <span>
                        {p.category} · {p.year}
                      </span>
                    </div>
                    <p>{p.shortDescription}</p>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* floating preview that follows the cursor (list view) */}
        <AnimatePresence>
          {view === 'list' && hovered && (
            <motion.div
              className="ppreview"
              style={{ x, y }}
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.4, ease: soft }}
            >
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={hovered.id}
                  className="ppreview__inner"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.5, ease: soft }}
                >
                  <Cover project={hovered} width={700} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <Footer />
    </PageTransition>
  )
}
