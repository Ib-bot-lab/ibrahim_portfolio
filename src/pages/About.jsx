import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import Footer from '../components/Footer'
import Marquee from '../components/Marquee'
import { FadeIn, ScrollWords, SplitReveal } from '../components/Reveal'
import { experience, site, skills, marquee } from '../data/site'
import Stats from '../sections/Stats'
import { isLowPower } from '../lib/device'

function Portrait() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 4])
  return (
    <div className="about__portrait" ref={ref}>
      <motion.div className="about__portrait-bg" style={isLowPower ? undefined : { rotate }} />
      <motion.img src="/hero.png" alt={site.name} style={isLowPower ? undefined : { y }} />
      <span className="about__portrait-tag">
        <i className="pulse-dot" /> Available for work
      </span>
    </div>
  )
}

function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  return (
    <div className="timeline" ref={ref}>
      <div className="timeline__line">
        <motion.div className="timeline__progress" style={{ scaleY: scrollYProgress }} />
      </div>
      {experience.map((e, i) => (
        <FadeIn key={e.role + e.company} delay={0.05} className="timeline__item">
          <span className="timeline__dot" />
          <span className="timeline__period">{e.period}</span>
          <div className="timeline__body">
            <h3>
              {e.role} <em>@ {e.company}</em>
            </h3>
            <p>{e.text}</p>
          </div>
          <span className="timeline__no">0{i + 1}</span>
        </FadeIn>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <PageTransition>
      <PageHeader eyebrow="( About me )" title="ABOUT" serif="the developer">
        <p className="lead">{site.intro}</p>
      </PageHeader>

      <section className="section about container">
        <div className="about__grid">
          <Portrait />
          <div className="about__bio">
            <span className="eyebrow">( Story )</span>
            {site.bio.map((p, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <p className={i === 0 ? 'about__lead' : ''}>{p}</p>
              </FadeIn>
            ))}
            <FadeIn delay={0.3} className="about__facts">
              <div>
                <small>Based in</small>
                <strong>{site.location}</strong>
              </div>
              <div>
                <small>Focus</small>
                <strong>Web · Mobile · AI</strong>
              </div>
              <div>
                <small>Email</small>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <Marquee items={marquee} />

      <section className="section container">
        <div className="section-head">
          <span className="eyebrow">( Toolbox )</span>
          <SplitReveal text="Skills & tech stack" className="h2" />
        </div>
        <div className="skills">
          {skills.map((g, gi) => (
            <FadeIn key={g.group} delay={gi * 0.08} className="skills__group">
              <h4>
                <span>0{gi + 1}</span> {g.group}
              </h4>
              <div className="skills__items">
                {g.items.map((s, i) => (
                  <motion.span
                    key={s}
                    className="skill"
                    initial={isLowPower ? false : { opacity: 0, scale: 0.6 }}
                    whileInView={isLowPower ? undefined : { opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.2 + i * 0.04 }}
                    whileHover={{ y: -4 }}
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <span className="eyebrow">( Journey )</span>
          <SplitReveal text="Experience" className="h2" />
        </div>
        <Timeline />
      </section>

      <section className="section container">
        <ScrollWords
          className="intro__text"
          text="Good software is *invisible.* It just works, feels effortless, and quietly makes people’s lives *better.* That’s what I build."
        />
      </section>

      <Stats />
      <Footer />
    </PageTransition>
  )
}
