import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { projects } from '../data/siteData.js'

function Projects({ whatsappUrl }) {
  return (
    <section className="section section-soft" id="proyectos">
      <div className="section-heading">
        <span className="section-kicker">Ejemplos de páginas</span>
        <h2>Ideas listas para adaptar a tu negocio</h2>
        <p>
          Estos ejemplos muestran estilos y estructuras que se pueden convertir
          en una página real para tu marca.
        </p>
      </div>

      <div className="grid three-columns">
        {projects.map(({ icon: Icon, slug, title, description, tech, tone }) => (
          <article className="project-card" key={title}>
            <div className={`project-preview ${tone}`}>
              <div className="browser-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="preview-layout">
                <Icon size={34} />
                <div>
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
            <div className="project-body">
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="tag-list">
                {tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="card-actions">
                <a className="text-link" href={`#demo-${slug}`}>
                  Ver ejemplo
                  <ArrowUpRight size={16} />
                </a>
                <a
                  className="text-link strong"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Solicitar algo parecido
                  <MessageCircle size={16} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
