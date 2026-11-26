import PageTransition from '../components/PageTransition'
import Hero from '../sections/Hero'
import Intro from '../sections/Intro'
import Services from '../sections/Services'
import FeaturedWork from '../sections/FeaturedWork'
import AISection from '../sections/AISection'
import Stats from '../sections/Stats'
import Marquee from '../components/Marquee'
import Footer from '../components/Footer'
import { marquee } from '../data/site'

export default function Home({ ready }) {
  return (
    <PageTransition className="home">
      <Hero ready={ready} />
      <Intro />
      <Marquee items={marquee} />
      <Services />
      <FeaturedWork />
      <AISection />
      <Stats />
      <Marquee items={['Available for freelance', 'Let’s build something great']} reverse outline />
      <Footer />
    </PageTransition>
  )
}
