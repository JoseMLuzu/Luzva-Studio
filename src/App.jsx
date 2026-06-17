import { MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import Benefits from './components/Benefits.jsx'
import ContactCTA from './components/ContactCTA.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Process from './components/Process.jsx'
import ProjectDemo from './components/ProjectDemo.jsx'
import Projects from './components/Projects.jsx'
import Services from './components/Services.jsx'
import Testimonials from './components/Testimonials.jsx'
import { contact, projects } from './data/siteData.js'

const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
  contact.whatsappMessage,
)}`

function App() {
  const [hash, setHash] = useState(window.location.hash)
  const demoSlug = hash.startsWith('#demo-') ? hash.replace('#demo-', '') : ''
  const activeDemo = projects.find((project) => project.slug === demoSlug)

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash)

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (activeDemo) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [activeDemo])

  return (
    <>
      <Navbar whatsappUrl={whatsappUrl} />
      {activeDemo ? (
        <ProjectDemo project={activeDemo} whatsappUrl={whatsappUrl} />
      ) : (
        <main>
          <Hero whatsappUrl={whatsappUrl} />
          <Benefits />
          <Projects whatsappUrl={whatsappUrl} />
          <Services whatsappUrl={whatsappUrl} />
          <Process />
          <Testimonials />
          <ContactCTA whatsappUrl={whatsappUrl} />
        </main>
      )}
      <Footer />
      <a
        className="floating-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Cotizar por WhatsApp"
      >
        <MessageCircle size={26} />
      </a>
    </>
  )
}

export default App
