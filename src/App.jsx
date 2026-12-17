import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Lineup from './components/Lineup'
import Services from './components/Services'
import StatBar from './components/StatBar'
import Shop from './components/Shop'
import CarsForSale from './components/CarsForSale'
import Heritage from './components/Heritage'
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
        <Lineup />
        <Services />
        <StatBar />
        <Shop />
        <CarsForSale />
        <Heritage />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
