import { MessageCircle } from 'lucide-react'

function ContactCTA({ whatsappUrl }) {
  return (
    <section className="section contact-cta" id="contacto">
      <div>
        <span className="section-kicker">Contacto</span>
        <h2>¿Quieres una página web para tu negocio?</h2>
        <p>
          Escríbeme y te ayudo a convertir tu idea en una página profesional.
        </p>
      </div>
      <a
        className="btn btn-primary btn-large"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={22} />
        Cotizar por WhatsApp
      </a>
    </section>
  )
}

export default ContactCTA
