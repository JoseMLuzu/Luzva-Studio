import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react'
import heroMockup from '../assets/hero-web-studio-mockup.png'

function Hero({ whatsappUrl }) {
  return (
    <section className="hero section" id="inicio">
      <div className="hero-content">
        <div className="eyebrow">
          <CheckCircle2 size={18} />
          Diseño web profesional para vender mejor
        </div>
        <h1>
          Creo páginas web modernas para negocios que quieren verse más
          profesionales y conseguir más clientes.
        </h1>
        <p>
          Diseño y desarrollo páginas rápidas, responsive y adaptadas a tu
          marca: landing pages, páginas informativas, catálogos y portfolios.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#proyectos">
            Ver proyectos
            <ArrowRight size={18} />
          </a>
          <a
            className="btn btn-secondary"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            Cotizar por WhatsApp
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-label="Mockup de páginas web modernas">
        <img src={heroMockup} alt="Mockup de páginas web modernas" />
        <div className="floating-card card-one">
          <span>+ rápido</span>
          <strong>Responsive</strong>
        </div>
        <div className="floating-card card-two">
          <span>Contacto directo</span>
          <strong>WhatsApp</strong>
        </div>
      </div>
    </section>
  )
}

export default Hero
