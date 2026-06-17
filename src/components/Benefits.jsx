import { benefits } from '../data/siteData.js'

function Benefits() {
  return (
    <section className="section benefits" aria-labelledby="benefits-title">
      <div className="section-heading">
        <span className="section-kicker">Beneficios</span>
        <h2 id="benefits-title">Una página pensada para generar confianza</h2>
      </div>

      <div className="grid four-columns">
        {benefits.map(({ icon: Icon, title, text }) => (
          <article className="feature-card" key={title}>
            <div className="icon-box">
              <Icon size={24} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Benefits
