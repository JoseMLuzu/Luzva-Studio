import { useState } from 'react'
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Scissors,
  ShoppingCart,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react'

const demoContent = {
  restaurante: {
    menu: {
      Entradas: [
        ['Bruschetta fresca', 'Tomate confitado, albahaca y pan artesanal'],
        ['Croquetas de queso', 'Crocantes, cremosas y listas para compartir'],
        ['Ensalada mediterránea', 'Vegetales frescos, feta y vinagreta cítrica'],
      ],
      Fuertes: [
        ['Pasta artesanal', 'Salsa cremosa, parmesano y hierbas frescas'],
        ['Burger de la casa', 'Pan brioche, carne premium y papas rústicas'],
        ['Salmón a la parrilla', 'Vegetales salteados y mantequilla de limón'],
      ],
      Postres: [
        ['Tiramisú', 'Café, mascarpone y cacao'],
        ['Cheesecake', 'Frutos rojos y base crocante'],
        ['Brownie tibio', 'Chocolate intenso y helado'],
      ],
    },
    storyTitle: 'Una experiencia pensada para abrir el apetito',
    story:
      'La página no solo muestra platos: guía al visitante desde el primer antojo hasta la reserva. Ideal para anuncios, redes sociales y búsquedas locales.',
    spotlight: ['Menú por categorías', 'Reservas rápidas', 'Mapa y horarios'],
  },
  hotel: {
    rooms: [
      ['Suite premium', 'Vista exterior, desayuno y cama king', '$___ / noche'],
      ['Habitación doble', 'Ideal para parejas o viajes ejecutivos', '$___ / noche'],
      ['Familiar superior', 'Más espacio, dos camas y amenities', '$___ / noche'],
    ],
    amenities: ['WiFi rápido', 'Recepción 24/7', 'Desayuno', 'Parqueadero', 'Traslado', 'Pet friendly'],
    storyTitle: 'Una página que reduce preguntas antes de reservar',
    story:
      'El huésped ve habitaciones, beneficios, fechas y ubicación sin perderse. La reserva se cierra por WhatsApp con más contexto y menos fricción.',
  },
  barberia: {
    slots: ['10:00 AM', '12:30 PM', '3:00 PM', '5:30 PM'],
    services: [
      ['Corte premium', 'Asesoría, lavado y acabado final', '45 min'],
      ['Barba ritual', 'Toalla caliente, navaja y perfilado', '30 min'],
      ['Combo total', 'Corte, barba, cejas y styling', '75 min'],
    ],
    storyTitle: 'Agenda clara para convertir seguidores en citas',
    story:
      'Una barbería necesita vender estilo. Esta página combina precios visibles, horarios disponibles, galería y botón de reserva directo.',
  },
  'tienda-ropa': {
    categories: {
      Todos: [
        ['Chaqueta urbana', 'Nueva colección', '$___'],
        ['Jean clásico', 'Tallas 28 a 36', '$___'],
        ['Camiseta oversize', 'Colores disponibles', '$___'],
      ],
      Mujer: [
        ['Blazer lino', 'Look oficina casual', '$___'],
        ['Top satinado', 'Edición limitada', '$___'],
        ['Falda midi', 'Disponible en dos tonos', '$___'],
      ],
      Hombre: [
        ['Camisa resort', 'Tela liviana', '$___'],
        ['Jogger premium', 'Corte cómodo', '$___'],
        ['Polo tejido', 'Básico elevado', '$___'],
      ],
    },
    storyTitle: 'Catálogo visual para vender sin montar ecommerce completo',
    story:
      'El cliente puede ver productos, filtrar por categoría y pedir por WhatsApp. Es ideal para tiendas que venden por redes.',
  },
  gimnasio: {
    plans: [
      ['Básico', 'Acceso libre y rutina inicial', '$___'],
      ['Pro', 'Clases grupales y seguimiento mensual', '$___'],
      ['Elite', 'Entrenador personalizado y plan nutricional', '$___'],
    ],
    schedule: ['Funcional 6:00 AM', 'Fuerza 12:00 PM', 'HIIT 6:30 PM', 'Movilidad 7:30 PM'],
    storyTitle: 'Planes, horarios y resultados en una misma experiencia',
    story:
      'La página presenta programas, clases y beneficios de forma directa para que una persona decida si quiere empezar.',
  },
  'landing-page': {
    funnel: ['Problema claro', 'Oferta irresistible', 'Beneficios medibles', 'Señales de confianza', 'CTA directo'],
    metrics: ['+ confianza', 'Menos dudas', 'Más mensajes', 'Mejor seguimiento'],
    storyTitle: 'Una página de venta construida para campañas',
    story:
      'Pensada para publicar en redes, enviar por WhatsApp o usar en anuncios. Toda la estructura empuja a una sola acción.',
  },
}

function EditorialGallery({ project }) {
  const { demo } = project

  return (
    <section className="premium-gallery">
      <div className="premium-copy">
        <span className="section-kicker">Aplicación para tu negocio</span>
        <h3>{demoContent[project.slug].storyTitle}</h3>
        <p>{demoContent[project.slug].story}</p>
      </div>
      <div className="gallery-mosaic">
        <img src={demo.live.image} alt={`Foto principal de ${demo.businessName}`} />
        <img src={demo.live.detailImage} alt={`Detalle visual de ${demo.businessName}`} />
        <div>
          <Star size={20} />
          <strong>Diseño enfocado en confianza</strong>
          <span>Fotos, contenido y llamadas a la acción pensadas para vender.</span>
        </div>
      </div>
    </section>
  )
}

function PersonalizedLiveDemo({ project, whatsappUrl }) {
  const [activeMenu, setActiveMenu] = useState('Fuertes')
  const [activeShop, setActiveShop] = useState('Todos')
  const [selectedPlan, setSelectedPlan] = useState('Pro')
  const { slug, demo } = project
  const content = demoContent[slug]

  if (slug === 'restaurante') {
    return (
      <>
        <section className="restaurant-signature">
          <div className="live-section-title">
            <span>Menú interactivo</span>
            <h3>Una carta visual que vende antes de que el cliente pregunte</h3>
          </div>
          <div className="pill-row">
            {Object.keys(content.menu).map((category) => (
              <button
                className={activeMenu === category ? 'is-active' : ''}
                key={category}
                type="button"
                onClick={() => setActiveMenu(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="menu-board menu-board-rich">
            {content.menu[activeMenu].map(([item, detail]) => (
              <article key={item}>
                <strong>{item}</strong>
                <span>{detail}</span>
                <b>$___</b>
              </article>
            ))}
          </div>
        </section>
        <section className="location-reserve">
          <div>
            <MapPin size={22} />
            <strong>Zona gastronómica central</strong>
            <span>Mapa, horarios y dirección listos para editar.</span>
          </div>
          <form>
            <input placeholder="Nombre" />
            <input placeholder="Personas" />
            <input type="time" />
            <a href={whatsappUrl} target="_blank" rel="noreferrer">Reservar</a>
          </form>
        </section>
      </>
    )
  }

  if (slug === 'hotel') {
    return (
      <>
        <section className="booking-panel booking-panel-luxury">
          <div>
            <span className="section-kicker">Reserva visual</span>
            <h3>Consulta disponibilidad con contexto real de viaje</h3>
            <p>Fechas, huéspedes y tipo de habitación en un bloque claro para reducir mensajes repetidos.</p>
          </div>
          <form>
            <label>Llegada<input type="date" /></label>
            <label>Salida<input type="date" /></label>
            <label>Huéspedes<select defaultValue="2"><option value="1">1 huésped</option><option value="2">2 huéspedes</option><option value="4">4 huéspedes</option></select></label>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">Consultar</a>
          </form>
        </section>
        <section className="room-grid room-grid-rich">
          {content.rooms.map(([name, detail, price]) => (
            <article key={name}>
              <Calendar size={22} />
              <h4>{name}</h4>
              <p>{detail}</p>
              <strong>{price}</strong>
            </article>
          ))}
        </section>
        <div className="amenity-row amenity-row-rich">
          {content.amenities.map((item) => <span key={item}>{item}</span>)}
        </div>
      </>
    )
  }

  if (slug === 'barberia') {
    return (
      <section className="barber-layout barber-layout-premium">
        <div>
          <span className="section-kicker">Agenda premium</span>
          <h3>Servicios, duración y turnos disponibles sin llamar</h3>
          <p>Perfecto para convertir visitantes de redes sociales en citas confirmadas.</p>
          <div className="slot-grid">
            {content.slots.map((slot) => <button key={slot} type="button">{slot}</button>)}
          </div>
        </div>
        <div className="service-stack">
          {content.services.map(([name, detail, duration]) => (
            <article key={name}>
              <Scissors size={20} />
              <div>
                <strong>{name}</strong>
                <span>{detail}</span>
              </div>
              <b>{duration}</b>
            </article>
          ))}
        </div>
      </section>
    )
  }

  if (slug === 'tienda-ropa') {
    return (
      <section className="shop-demo shop-demo-premium">
        <div className="shop-toolbar">
          <div>
            <span className="section-kicker">Lookbook + catálogo</span>
            <h3>Una tienda visual que invita a pedir por WhatsApp</h3>
          </div>
          <div className="pill-row">
            {Object.keys(content.categories).map((category) => (
              <button
                className={activeShop === category ? 'is-active' : ''}
                key={category}
                type="button"
                onClick={() => setActiveShop(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div className="product-grid product-grid-rich">
          {content.categories[activeShop].map(([product, detail, price]) => (
            <article key={product}>
              <ShoppingCart size={22} />
              <h4>{product}</h4>
              <p>{detail}</p>
              <strong>{price}</strong>
            </article>
          ))}
        </div>
      </section>
    )
  }

  if (slug === 'gimnasio') {
    return (
      <>
        <section className="gym-plans gym-plans-premium">
          <div className="live-section-title">
            <span>Planes comparables</span>
            <h3>El usuario entiende qué plan le conviene antes de escribir</h3>
          </div>
          <div className="plan-grid plan-grid-rich">
            {content.plans.map(([name, detail, price]) => (
              <button
                className={selectedPlan === name ? 'is-active' : ''}
                key={name}
                type="button"
                onClick={() => setSelectedPlan(name)}
              >
                <strong>{name}</strong>
                <span>{detail}</span>
                <b>{price}</b>
              </button>
            ))}
          </div>
        </section>
        <section className="schedule-row schedule-row-rich">
          {content.schedule.map((item) => (
            <div key={item}>
              <Users size={18} />
              {item}
            </div>
          ))}
        </section>
      </>
    )
  }

  return (
    <>
      <section className="funnel-demo funnel-demo-premium">
        <div>
          <span className="section-kicker">Embudo de venta</span>
          <h3>Una landing más completa que una simple página bonita</h3>
          <p>Presenta la oferta, elimina dudas, muestra señales de confianza y dirige al usuario hacia WhatsApp.</p>
        </div>
        <div className="funnel-steps funnel-steps-rich">
          {content.funnel.map((item, index) => (
            <article key={item}>
              <span>{index + 1}</span>
              <strong>{item}</strong>
            </article>
          ))}
        </div>
      </section>
      <section className="metric-row metric-row-rich">
        {content.metrics.map((item) => (
          <div key={item}>
            <TrendingUp size={18} />
            {item}
          </div>
        ))}
      </section>
    </>
  )
}

function ProjectDemo({ project, whatsappUrl }) {
  const { icon: Icon, slug, title, tone, demo, tech } = project
  const live = demo.live

  return (
    <main className={`demo-page demo-${tone}`}>
      <section className="demo-hero">
        <a className="demo-back" href="#proyectos">
          <ArrowLeft size={18} />
          Volver a proyectos
        </a>

        <div className="demo-hero-grid">
          <div>
            <div className="eyebrow demo-eyebrow">
              <Sparkles size={18} />
              Ejemplo premium de {title.toLowerCase()}
            </div>
            <h1>{demo.headline}</h1>
            <p>{demo.subtext}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle size={18} />
                Solicitar algo parecido
              </a>
              <a className="btn btn-secondary" href="#demo-real">Ver página completa</a>
            </div>
          </div>

          <div className="demo-browser premium-browser-card">
            <img src={live.image} alt={`Vista premium de ${demo.businessName}`} />
            <div>
              <span>{demo.businessName}</span>
              <strong>{demo.cta}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="demo-section">
        <div className="demo-stat-grid">
          {demo.stats.map((stat) => (
            <article key={stat}>
              <CheckCircle2 size={20} />
              <strong>{stat}</strong>
            </article>
          ))}
        </div>

        <div className="demo-content-grid">
          <article className="demo-panel">
            <span className="section-kicker">Estructura incluida</span>
            <h2>Secciones que hacen que se sienta real</h2>
            <div className="demo-section-list">
              {demo.sections.map((section, index) => (
                <div key={section}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{section}</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="demo-panel">
            <span className="section-kicker">Confianza</span>
            <h2>Más contenido, más contexto, más intención de compra</h2>
            <p>
              Esta página muestra fotos, bloques de venta, interacción y llamadas
              a WhatsApp para que el visitante entienda rápido qué ofreces.
            </p>
            <div className="tag-list">
              {tech.map((item) => <span key={item}>{item}</span>)}
            </div>
            <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
              Cotizar este estilo
            </a>
          </article>
        </div>
      </section>

      <section className="live-preview-wrap" id="demo-real" aria-label={`Página de ejemplo de ${title}`}>
        <div className="section-heading">
          <span className="section-kicker">Vista para clientes</span>
          <h2>Una página completa que el cliente puede imaginar como propia</h2>
          <p>
            Pensada para mostrar lo más importante de tu negocio, responder dudas
            frecuentes y llevar al visitante a escribir por WhatsApp.
          </p>
        </div>

        <div className={`live-site live-${tone} live-site-${slug}`}>
          <header className="live-nav">
            <a href="#demo-real" className="live-logo">
              <Icon size={20} />
              {demo.businessName}
            </a>
            <nav>
              {live.nav.map((item) => <a key={item} href="#demo-real">{item}</a>)}
            </nav>
          </header>

          <section className="live-hero live-hero-premium">
            <div>
              <span>{live.eyebrow}</span>
              <h2>{live.heroTitle}</h2>
              <p>{live.heroText}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle size={18} />
                  {live.primaryAction}
                </a>
                <a className="btn btn-secondary" href="#demo-ofertas">{live.secondaryAction}</a>
              </div>
            </div>

            <div className="live-visual live-collage">
              <img className="collage-main" src={live.image} alt={`Foto principal de ${demo.businessName}`} />
              <img className="collage-detail" src={live.detailImage} alt={`Foto detalle de ${demo.businessName}`} />
              <div className="live-floating-note">
                <Star size={18} />
                Diseño premium editable
              </div>
            </div>
          </section>

          <EditorialGallery project={project} />

          <section className="live-band live-band-premium">
            <div>
              <span className="section-kicker">Lo que vende</span>
              <h3>{live.featureTitle}</h3>
              <p>{live.featureText}</p>
            </div>
            <div className="live-feature-grid">
              {live.items.map((item) => (
                <article key={item}>
                  <Icon size={24} />
                  <strong>{item}</strong>
                  <span>Bloque personalizable para fotos, precios, beneficios y detalles reales.</span>
                </article>
              ))}
            </div>
          </section>

          <PersonalizedLiveDemo project={project} whatsappUrl={whatsappUrl} />

          <section className="live-offers live-offers-premium" id="demo-ofertas">
            <div className="live-section-title">
              <span>Servicios / productos</span>
              <h3>Opciones destacadas listas para editar</h3>
            </div>
            <div className="live-offer-grid">
              {live.offers.map((offer) => (
                <article key={offer.name}>
                  <span>{offer.price}</span>
                  <h4>{offer.name}</h4>
                  <p>{offer.detail}</p>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer">Pedir información</a>
                </article>
              ))}
            </div>
          </section>

          <section className="live-proof live-proof-premium">
            <div className="proof-item">
              <CheckCircle2 size={20} />
              <strong>Contenido editable</strong>
              <span>Textos, fotos, precios y secciones adaptadas a tu negocio.</span>
            </div>
            <div className="proof-item">
              <MessageCircle size={20} />
              <strong>Contacto directo</strong>
              <span>Botones visibles para recibir mensajes por WhatsApp.</span>
            </div>
            <div className="proof-item">
              <Users size={20} />
              <strong>Enfoque comercial</strong>
              <span>Estructura pensada para explicar, generar confianza y vender.</span>
            </div>
          </section>

          <section className="live-final live-final-premium">
            <Clock size={26} />
            <h3>¿Quieres algo parecido para tu negocio?</h3>
            <p>
              Se adapta con tus colores, imágenes, precios, servicios, promociones
              y datos de contacto.
            </p>
            <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
              Cotizar esta página
            </a>
          </section>
        </div>
      </section>
    </main>
  )
}

export default ProjectDemo
