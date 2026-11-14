import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ClientStrip from './components/ClientStrip'
import About from './components/About'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sea"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <ClientStrip />
        <About />
        <HowItWorks />
        <Features />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
