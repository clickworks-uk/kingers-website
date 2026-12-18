import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeatureRow from './components/FeatureRow'
import About from './components/About'
import ServicesGrid from './components/ServicesGrid'
import Gallery from './components/Gallery'
import Events from './components/Events'
import Parts from './components/Parts'
import JoinBand from './components/JoinBand'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <div className="min-h-screen bg-ink">
      <Navbar />
      <main>
        <Hero />
        <FeatureRow />
        <About />
        <ServicesGrid />
        <Gallery />
        <Events />
        <Parts />
        <JoinBand />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
