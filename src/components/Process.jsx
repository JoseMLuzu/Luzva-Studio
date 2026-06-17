import { processSteps } from '../data/siteData.js'

function Process() {
  return (
    <section className="section section-dark" id="proceso">
      <div className="section-heading">
        <span className="section-kicker">Cómo trabajo</span>
        <h2>Un proceso claro desde la idea hasta la publicación</h2>
      </div>

      <div className="process-list">
        {processSteps.map((step, index) => (
          <article className="process-step" key={step}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{step}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Process
