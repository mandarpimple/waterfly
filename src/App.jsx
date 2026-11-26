import { JourneyProvider } from './journey/JourneyContext'
import BottleCanvas from './journey/BottleCanvas'
import { Hero, Process, Pure, Quote, Sizes, Studio, Trust, Wild, Words } from './journey/Chapters'
import Nav from './components/Nav'
import Rail from './components/Rail'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

/* One scroll journey: a 3D Waterfly bottle travels through nine chapters.
 * Order: bottle → pure water → your name (label studio) → sizes → three steps
 * → in the wild (photos) → clients → kind words → quote. */
export default function App() {
  return (
    <JourneyProvider>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <BottleCanvas />
      <Nav />
      <Rail />
      <main id="main">
        <Hero />
        <Pure />
        <Studio />
        <Sizes />
        <Process />
        <Wild />
        <Trust />
        <Words />
        <Quote />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </JourneyProvider>
  )
}
