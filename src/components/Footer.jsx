import { Link, useNavigate } from 'react-router-dom'
import { site } from '../data/site'
import { SplitReveal } from './Reveal'
import Magnetic from './Magnetic'

export default function Footer() {
  const navigate = useNavigate()

  return (
    <footer className="footer">
      <div className="footer__glow" />
      <div className="container">
        <p className="eyebrow">Have a project in mind?</p>
        <div className="footer__cta">
          <Link to="/contact" data-cursor="Say hi">
            <SplitReveal as="span" text="Let's work" className="footer__big" />
          </Link>
          <span className="footer__line">
            <Link to="/contact" data-cursor="Say hi" className="footer__big footer__big--serif">
              together
            </Link>
            {/* Secret admin entrance: this full stop is a button */}
            <button type="button" className="secret-dot" aria-label="." onClick={() => navigate('/admin/login')}>
              .
            </button>
          </span>
        </div>

        <div className="footer__row">
          <Magnetic>
            <a className="btn btn--gold" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </Magnetic>
          <div className="footer__socials">
            {site.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="link-line">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>{site.location}</span>
          <button className="footer__top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
