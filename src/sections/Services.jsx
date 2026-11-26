import { motion } from 'framer-motion'
import { services } from '../data/site'
import { SplitReveal, FadeIn } from '../components/Reveal'

export default function Services() {
  return (
    <section className="services section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">( What I do )</span>
          <SplitReveal text="Services built for real products" className="h2" />
        </div>

        <div className="services__list">
          {services.map((s, i) => (
            <FadeIn key={s.no} delay={i * 0.06}>
              <motion.div className="service" whileHover="hover" initial="rest" animate="rest">
                <motion.div
                  className="service__fill"
                  variants={{ rest: { scaleY: 0 }, hover: { scaleY: 1 } }}
                  transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                />
                <span className="service__no">{s.no}</span>
                <h3 className="service__title">{s.title}</h3>
                <p className="service__text">{s.text}</p>
                <div className="service__tags">
                  {s.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <motion.span
                  className="service__arrow"
                  variants={{ rest: { rotate: 0 }, hover: { rotate: 45 } }}
                >
                  ↗
                </motion.span>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
