import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Footer from '../components/Footer'
import Cover from '../components/Cover'
import Magnetic from '../components/Magnetic'
import { FadeIn, SplitReveal } from '../components/Reveal'
import { useProjects } from '../lib/projects'
import { optimized } from '../lib/cloudinary'
import { isLowPower } from '../lib/device'

const soft = [0.22, 1, 0.36, 1]

export default function ProjectDetail() {
  const { slug } = useParams()
  const { projects, loading } = useProjects()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null

  const coverRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: coverRef, offset: ['start end', 'end start'] })
  // Skip scroll-linked parallax on mobile — JS-driven transforms on every scroll
  // frame cause dropped frames on phone GPUs; native scroll is smooth on its own.
  const coverScale = useTransform(scrollYProgress, [0, 0.5, 1], isLowPower ? [1, 1, 1] : [0.86, 1, 1.04])
  const coverY = useTransform(scrollYProgress, [0, 1], isLowPower ? ['0%', '0%'] : ['-6%', '6%'])

  if (loading) return <PageTransition><div className="container section">Loading…</div></PageTransition>

  if (!project)
    return (
      <PageTransition>
        <div className="container section notfound">
          <h1 className="h1">Project not found</h1>
          <Link to="/projects" className="btn btn--gold">
            Back to work
          </Link>
        </div>
      </PageTransition>
    )

  const meta = [
    ['Role', project.role],
    ['Client', project.client],
    ['Year', project.year],
    ['Duration', project.duration],
    ['Category', project.category],
  ].filter(([, v]) => v)

  return (
    <PageTransition>
      <header className="pd-head container">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          <Link to="/projects" className="link-arrow link-arrow--back">
            <span>←</span> All projects
          </Link>
        </motion.div>
        <h1 className="pd-title">
          {project.title.split(' ').map((w, i) => (
            <span className="hero__mask" key={i}>
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: soft, delay: 0.6 + i * 0.08 }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="lead pd-short"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: soft, delay: 0.9 }}
        >
          {project.shortDescription}
        </motion.p>

        <motion.div
          className="pd-meta"
          initial="hide"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 1 } } }}
        >
          {meta.map(([k, v]) => (
            <motion.div key={k} variants={{ hide: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
              <small>{k}</small>
              <strong>{v}</strong>
            </motion.div>
          ))}
        </motion.div>
      </header>

      <div className="pd-cover container" ref={coverRef}>
        <motion.div className="pd-cover__inner" style={{ scale: coverScale }}>
          <motion.div style={{ y: coverY, height: '112%', marginTop: '-6%' }}>
            <Cover project={project} width={2000} />
          </motion.div>
        </motion.div>
      </div>

      <section className="section container pd-body">
        <aside className="pd-aside">
          <FadeIn>
            <span className="eyebrow">( Tech stack )</span>
            <div className="pd-tech">
              {(project.tech || []).map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="pd-links">
            {project.liveUrl && (
              <Magnetic>
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn--gold">
                  Live site <span className="btn__arrow">↗</span>
                </a>
              </Magnetic>
            )}
            {project.githubUrl && (
              <Magnetic>
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn--outline">
                  Source code <span className="btn__arrow">↗</span>
                </a>
              </Magnetic>
            )}
          </FadeIn>
        </aside>

        <div className="pd-desc">
          <span className="eyebrow">( Overview )</span>
          {(project.description || '').split(/\n\s*\n/).map((para, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <p className={i === 0 ? 'pd-desc__lead' : ''}>{para}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {project.gallery?.length > 0 && (
        <section className="container pd-gallery">
          {project.gallery.map((src, i) => (
            <FadeIn key={src} delay={(i % 2) * 0.1} className={`pd-gallery__item ${i % 3 === 0 ? 'is-wide' : ''}`}>
              <img src={optimized(src, 1600)} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" />
            </FadeIn>
          ))}
        </section>
      )}

      {next && next.id !== project.id && (
        <section className="pd-next container">
          <span className="eyebrow">( Next project )</span>
          <Link to={`/projects/${next.slug}`} className="pd-next__link" data-cursor="Next">
            <SplitReveal as="span" text={next.title} className="pd-next__title" />
            <div className="pd-next__thumb">
              <Cover project={next} width={700} />
            </div>
          </Link>
        </section>
      )}

      <Footer />
    </PageTransition>
  )
}
