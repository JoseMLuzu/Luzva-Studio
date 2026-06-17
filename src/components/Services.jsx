import { MessageCircle } from 'lucide-react'
import { services } from '../data/siteData.js'

function Services({ whatsappUrl }) {
  return (
    <section className="section" id="servicios">
      <div className="section-heading">
        <span className="section-kicker">Servicios</span>
        <h2>Soluciones web para diferentes etapas de tu negocio</h2>
      </div>

      <div className="grid three-columns">
        {services.map(({ icon: Icon, title, description, price }) => (
          <article className="service-card" key={title}>
            <div className="service-top">
              <div className="icon-box">
                <Icon size={22} />
              </div>
              <span>{price}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <a
              className="btn btn-small"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} />
              Cotizar servicio
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
