import { contact, navLinks, socialLinks } from '../data/siteData.js'
import Logo from './Logo.jsx'

function Footer() {
  return (
    <footer className="footer">
      <div>
        <a className="brand footer-brand" href="#inicio">
          <Logo />
        </a>
        <p>
          Páginas web modernas para negocios, emprendimientos y marcas
          personales.
        </p>
      </div>

      <div className="footer-links">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>

      <div className="footer-contact">
        {socialLinks.map(({ icon: Icon, label, href }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">
            <Icon size={17} />
            {label}
          </a>
        ))}
      </div>

      <div className="copyright">
        © {new Date().getFullYear()} {contact.brand}. Todos los derechos
        reservados.
      </div>
    </footer>
  )
}

export default Footer
