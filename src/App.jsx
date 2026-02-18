import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Realisations from './components/Realisations'
import About from './components/About'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'
import RealisationDetail from './components/RealisationDetail'

export default function App() {
  const [selectedRealisation, setSelectedRealisation] = useState(null)

  return (
    <div className="min-h-screen bg-[var(--color-dark)]">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Realisations onSelect={setSelectedRealisation} />
      <About />
      <Team />
      <Contact />
      <Footer />

      {selectedRealisation && (
        <RealisationDetail
          realisation={selectedRealisation}
          onClose={() => setSelectedRealisation(null)}
        />
      )}
    </div>
  )
}
