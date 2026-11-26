import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { site } from '../data/site'
import { FadeIn } from '../components/Reveal'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {n}
      <em>{suffix}</em>
    </span>
  )
}

export default function Stats() {
  return (
    <section className="stats section--sm">
      <div className="container stats__grid">
        {site.stats.map((s, i) => (
          <FadeIn key={s.label} delay={i * 0.08} className="stat">
            <strong className="stat__num">
              <Counter value={s.value} suffix={s.suffix} />
            </strong>
            <span className="stat__label">{s.label}</span>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
