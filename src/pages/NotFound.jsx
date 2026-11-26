import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'

export default function NotFound() {
  return (
    <PageTransition>
      <section className="container notfound">
        <h1 className="notfound__code">404</h1>
        <p className="lead">This page wandered off. Let’s get you back.</p>
        <Link to="/" className="btn btn--gold">
          Back home <span className="btn__arrow">↗</span>
        </Link>
      </section>
    </PageTransition>
  )
}
