import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useProjects } from '../lib/projects'
import Cover from '../components/Cover'
import { SplitReveal } from '../components/Reveal'
import Magnetic from '../components/Magnetic'
import { isLowPower } from '../lib/device'

function StackCard({ project, index, total, progress }) {
  const target = 1 - (total - index) * 0.04
  const range = [index / total, 1]
  // Skip scroll-linked scale on mobile — concurrent useTransform subscriptions
  // on sticky composited layers cause continuous GPU repaints every scroll frame.
  const scale = isLowPower ? 1 : useTransform(progress, range, [1, target])

  return (
    <div className="stack__item" style={{ top: `calc(12vh + ${index * 28}px)` }}>
      <motion.div className="stack__card" style={{ scale }}>
        <Link to={`/projects/${project.slug}`} className="stack__link" data-cursor="View">
          <div className="stack__info">
            <span className="stack__index">{String(index + 1).padStart(2, '0')}</span>
            <h3>{project.title}</h3>
            <p>{project.shortDescription}</p>
            <div className="stack__tags">
              {(project.tech || []).slice(0, 4).map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <span className="stack__meta">
              {project.category} — {project.year}
            </span>
          </div>
          <div className="stack__media">
            <Cover project={project} width={1200} />
          </div>
        </Link>
      </motion.div>
    </div>
  )
}

export default function FeaturedWork() {
  const { projects } = useProjects()
  const featured = projects.filter((p) => p.featured).slice(0, 4)
  const list = featured.length ? featured : projects.slice(0, 3)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section className="work section">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <span className="eyebrow">( Selected work )</span>
            <SplitReveal text="Featured projects" className="h2" />
          </div>
          <Magnetic>
            <Link to="/projects" className="btn btn--outline">
              All projects <span className="btn__arrow">↗</span>
            </Link>
          </Magnetic>
        </div>

        <div className="stack" ref={ref}>
          {list.map((p, i) => (
            <StackCard key={p.id} project={p} index={i} total={list.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  )
}
