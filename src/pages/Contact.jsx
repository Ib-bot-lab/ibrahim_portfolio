import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import Footer from '../components/Footer'
import Magnetic from '../components/Magnetic'
import { FadeIn } from '../components/Reveal'
import { site } from '../data/site'
import { isLowPower } from '../lib/device'

const soft = [0.22, 1, 0.36, 1]
const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 01-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 01-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 016.7 2.78 9.4 9.4 0 012.77 6.7c0 5.23-4.25 9.48-9.47 9.48zm8.06-17.54A11.33 11.33 0 0012.04.62C5.76.62.65 5.73.65 12.01c0 2 .52 3.96 1.52 5.69L.55 23.6l6.04-1.58a11.36 11.36 0 005.44 1.38h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z" />
    </svg>
  )
}

export default function Contact() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <PageTransition>
      <PageHeader eyebrow="( Contact )" title="SAY HELLO" serif="let's talk">
        <p className="lead">Got a project, a product idea or an AI use-case? Message me on WhatsApp. I usually reply within a few hours.</p>
      </PageHeader>

      <section className="section container contact">
        <div className="contact__info">
          <FadeIn>
            <span className="eyebrow">( Phone / WhatsApp )</span>
            <a href={waLink} target="_blank" rel="noreferrer" className="contact__email">
              {site.phone}
            </a>
          </FadeIn>
          <FadeIn delay={0.1}>
            <span className="eyebrow">( Email )</span>
            <a href={`mailto:${site.email}`} className="contact__line link-line">
              {site.email}
            </a>
          </FadeIn>
          <FadeIn delay={0.15}>
            <span className="eyebrow">( Location )</span>
            <p className="contact__line">{site.location}</p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <span className="eyebrow">( Socials )</span>
            <div className="contact__socials">
              {site.socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="link-line">
                  {s.label} ↗
                </a>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <a href={waLink} target="_blank" rel="noreferrer" className="wa-card" onMouseMove={onMove} data-cursor="Chat">
            <div className="wa-card__glow" />
            <div className="wa-card__rings">
              <span />
              <span />
              <span />
            </div>

            <motion.div
              className="wa-card__icon"
              animate={isLowPower ? undefined : { rotate: [0, -8, 8, -4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
            >
              <WhatsAppIcon />
            </motion.div>

            <div className="wa-card__status">
              <i className="pulse-dot" /> Online, replies fast
            </div>

            <h2 className="wa-card__title">
              Chat with me
              <br />
              <em>on WhatsApp</em>
            </h2>

            <div className="wa-card__bubble">
              <span>{site.whatsappMessage}</span>
              <small>Tap to send ✓✓</small>
            </div>

            <div className="wa-card__cta">
              <Magnetic>
                <span className="btn btn--wa btn--lg">
                  <WhatsAppIcon width={20} height={20} /> Open WhatsApp <span className="btn__arrow">↗</span>
                </span>
              </Magnetic>
              <span className="wa-card__number">{site.phone}</span>
            </div>

            <motion.span
              className="wa-card__arrow"
              initial={{ rotate: 0 }}
              whileHover={{ rotate: 45 }}
              transition={{ ease: soft }}
            >
              ↗
            </motion.span>
          </a>
        </FadeIn>
      </section>

      <Footer />
    </PageTransition>
  )
}
