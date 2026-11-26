import { Link } from 'react-router-dom'
import { ScrollWords, FadeIn } from '../components/Reveal'
import { site } from '../data/site'

export default function Intro() {
  return (
    <section className="intro section">
      <div className="container intro__grid">
        <FadeIn className="intro__side">
          <span className="eyebrow">( Hello )</span>
          <p className="muted">
            {site.name}
            <br />
            {site.role}
            <br />
            {site.location}
          </p>
        </FadeIn>
        <div>
          <ScrollWords
            className="intro__text"
            text="I craft *fast,* reliable software and *intelligent* AI products — from pixel-perfect interfaces to scalable back-ends — for teams who want their ideas to *ship* and *perform.*"
          />
          <FadeIn delay={0.1}>
            <Link to="/about" className="link-arrow">
              More about me <span>→</span>
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
