import { trustItems } from '../data/siteData.js'

function Testimonials() {
  return (
    <section className="section testimonials" aria-labelledby="trust-title">
      <div className="trust-strip">
        {trustItems.map(({ icon: Icon, label }) => (
          <div className="trust-item" key={label}>
            <Icon size={20} />
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="section-heading">
        <span className="section-kicker">Confianza</span>
        <h2 id="trust-title">Una entrega clara para que sepas qué estás comprando</h2>
        <p>
          Trabajo con estructura, comunicación directa y una página preparada
          para que puedas compartirla con clientes desde el primer día.
        </p>
      </div>
    </section>
  )
}

export default Testimonials
