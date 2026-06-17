import { Menu, MessageCircle, X } from 'lucide-react'
import { useState } from 'react'
import { navLinks } from '../data/siteData.js'
import Logo from './Logo.jsx'

function Navbar({ whatsappUrl }) {
  const [isOpen, setIsOpen] = useState(false)

  const handleNavClick = () => setIsOpen(false)

  return (
    <header className="navbar">
      <a className="brand" href="#inicio" onClick={handleNavClick}>
        <Logo />
      </a>

      <button
        className="nav-toggle"
        type="button"
        aria-label="Abrir menú"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((value) => !value)}
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={isOpen ? 'nav-links is-open' : 'nav-links'}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={handleNavClick}>
            {link.label}
          </a>
        ))}
        <a
          className="btn btn-primary nav-cta"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} />
          Cotizar por WhatsApp
        </a>
      </nav>
    </header>
  )
}

export default Navbar
