import {
  BadgeCheck,
  Brush,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Dumbbell,
  Handshake,
  Hotel,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Rocket,
  Scissors,
  Shirt,
  ShoppingBag,
  Sparkles,
  Store,
  Utensils,
  Wrench,
} from 'lucide-react'
import barbershopImage from '../assets/demo-barbershop.png'
import barbershopDetailImage from '../assets/demo-barbershop-detail.png'
import fashionImage from '../assets/demo-fashion.png'
import fashionDetailImage from '../assets/demo-fashion-detail.png'
import gymImage from '../assets/demo-gym.png'
import gymDetailImage from '../assets/demo-gym-detail.png'
import hotelImage from '../assets/demo-hotel.png'
import hotelDetailImage from '../assets/demo-hotel-detail.png'
import landingImage from '../assets/demo-landing.png'
import landingDetailImage from '../assets/demo-landing-detail.png'
import restaurantImage from '../assets/demo-restaurant.png'
import restaurantDetailImage from '../assets/demo-restaurant-detail.png'

export const contact = {
  brand: 'Luzva Studio',
  whatsappNumber: '593991907409',
  whatsappDisplay: '+593 099 190 7409',
  email: 'josemanuelluzuriaga@gmail.com',
  whatsappMessage:
    'Hola, quiero cotizar una página web para mi negocio. ¿Me puedes ayudar?',
}

export const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Contacto', href: '#contacto' },
]

export const benefits = [
  {
    icon: Brush,
    title: 'Diseño moderno',
    text: 'Una presencia visual clara, profesional y alineada con tu marca.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Adaptada a celular',
    text: 'Tu página se ve bien en móvil, tablet y computador desde el primer día.',
  },
  {
    icon: MessageCircle,
    title: 'Contacto por WhatsApp',
    text: 'Botones directos para que tus visitantes te escriban sin fricción.',
  },
  {
    icon: Rocket,
    title: 'Lista para publicar online',
    text: 'Entrega ordenada, optimizada y preparada para compartir con clientes.',
  },
]

export const projects = [
  {
    slug: 'restaurante',
    icon: Utensils,
    title: 'Página para restaurante',
    description: 'Landing con menú, reservas, horarios y llamada directa a WhatsApp.',
    tech: ['React', 'CSS', 'Responsive'],
    tone: 'coral',
    demo: {
      businessName: 'Sabor Urbano',
      headline: 'Comida fresca, reservas rápidas y un menú que abre el apetito.',
      subtext:
        'Ideal para restaurantes que quieren mostrar platos, horarios, ubicación y recibir reservas por WhatsApp.',
      cta: 'Reservar mesa',
      highlights: ['Menú destacado', 'Galería de platos', 'Reservas por WhatsApp'],
      stats: ['+32 platos', '4.8 reseñas', 'Abierto hoy'],
      sections: ['Especialidades', 'Menú digital', 'Ubicación', 'Opiniones'],
      live: {
        image: restaurantImage,
        detailImage: restaurantDetailImage,
        nav: ['Menú', 'Especiales', 'Ubicación', 'Reservar'],
        eyebrow: 'Restaurante familiar',
        heroTitle: 'Sabores de casa con una experiencia moderna.',
        heroText:
          'Platos frescos, atención cercana y reservas directas para almuerzos, cenas y eventos pequeños.',
        primaryAction: 'Reservar por WhatsApp',
        secondaryAction: 'Ver menú',
        featureTitle: 'Especialidades de la semana',
        featureText:
          'Una sección visual para vender los platos más rentables y antojar desde el celular.',
        items: ['Pasta artesanal', 'Burger de la casa', 'Postres frescos'],
        offers: [
          { name: 'Menú ejecutivo', detail: 'Entrada, plato fuerte y bebida.', price: '$___' },
          { name: 'Cena para dos', detail: 'Ideal para reservas de fin de semana.', price: '$___' },
          { name: 'Eventos pequeños', detail: 'Celebraciones con menú personalizado.', price: '$___' },
        ],
      },
    },
  },
  {
    slug: 'hotel',
    icon: Hotel,
    title: 'Página para hotel',
    description: 'Sitio informativo con habitaciones, servicios y formulario de consulta.',
    tech: ['React', 'SEO', 'UI'],
    tone: 'blue',
    demo: {
      businessName: 'Hotel Brisa Norte',
      headline: 'Habitaciones cómodas para viajeros que buscan una estadía tranquila.',
      subtext:
        'Ideal para hoteles, hostales y alojamientos que necesitan mostrar habitaciones, servicios y reservas directas.',
      cta: 'Consultar disponibilidad',
      highlights: ['Habitaciones', 'Servicios incluidos', 'Reservas directas'],
      stats: ['24/7 recepción', 'WiFi incluido', 'Centro ciudad'],
      sections: ['Habitaciones', 'Servicios', 'Galería', 'Contacto'],
      live: {
        image: hotelImage,
        detailImage: hotelDetailImage,
        nav: ['Habitaciones', 'Servicios', 'Galería', 'Reservar'],
        eyebrow: 'Hotel boutique',
        heroTitle: 'Descansa cerca de todo con atención personalizada.',
        heroText:
          'Habitaciones cómodas, desayuno disponible y contacto directo para consultar fechas en minutos.',
        primaryAction: 'Consultar disponibilidad',
        secondaryAction: 'Ver habitaciones',
        featureTitle: 'Habitaciones para cada viaje',
        featureText:
          'Muestra tipos de habitación, beneficios, fotos y una llamada clara para reservar.',
        items: ['Habitación estándar', 'Suite familiar', 'Plan romántico'],
        offers: [
          { name: 'Noche estándar', detail: 'Cama doble, WiFi y baño privado.', price: '$___' },
          { name: 'Plan familiar', detail: 'Más espacio y desayuno opcional.', price: '$___' },
          { name: 'Estadía ejecutiva', detail: 'Para viajes de trabajo y reservas rápidas.', price: '$___' },
        ],
      },
    },
  },
  {
    slug: 'barberia',
    icon: Scissors,
    title: 'Página para barbería',
    description: 'Diseño visual con servicios, precios, galería y reservas rápidas.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    tone: 'violet',
    demo: {
      businessName: 'Corte Fino Barber',
      headline: 'Cortes, barba y estilo con agenda directa desde el celular.',
      subtext:
        'Ideal para barberías que necesitan mostrar servicios, precios, trabajos recientes y agendar turnos.',
      cta: 'Agendar turno',
      highlights: ['Lista de precios', 'Galería de cortes', 'Agenda por WhatsApp'],
      stats: ['45 min promedio', '+120 clientes', 'Agenda semanal'],
      sections: ['Servicios', 'Barberos', 'Galería', 'Reservas'],
      live: {
        image: barbershopImage,
        detailImage: barbershopDetailImage,
        nav: ['Servicios', 'Precios', 'Galería', 'Agendar'],
        eyebrow: 'Barbería premium',
        heroTitle: 'Corte, barba y estilo con reserva directa.',
        heroText:
          'Una página visual para mostrar trabajos recientes, precios claros y agenda por WhatsApp.',
        primaryAction: 'Agendar turno',
        secondaryAction: 'Ver servicios',
        featureTitle: 'Servicios más pedidos',
        featureText:
          'Perfecto para que el cliente decida rápido y reserve sin preguntar lo básico.',
        items: ['Corte clásico', 'Barba y perfilado', 'Combo completo'],
        offers: [
          { name: 'Corte', detail: 'Asesoría de estilo y acabado profesional.', price: '$___' },
          { name: 'Barba', detail: 'Perfilado, navaja y cuidado final.', price: '$___' },
          { name: 'Combo premium', detail: 'Corte, barba y cejas en una sesión.', price: '$___' },
        ],
      },
    },
  },
  {
    slug: 'tienda-ropa',
    icon: Shirt,
    title: 'Página para tienda de ropa',
    description: 'Catálogo moderno para mostrar productos y recibir pedidos por WhatsApp.',
    tech: ['React', 'Cards', 'Catálogo'],
    tone: 'green',
    demo: {
      businessName: 'Luma Wear',
      headline: 'Un catálogo visual para vender colecciones sin complicar el pedido.',
      subtext:
        'Ideal para tiendas que quieren enseñar productos, tallas, precios editables y recibir pedidos por WhatsApp.',
      cta: 'Pedir catálogo',
      highlights: ['Productos destacados', 'Filtros por categoría', 'Pedido directo'],
      stats: ['Nueva colección', 'Envíos locales', 'Stock editable'],
      sections: ['Colecciones', 'Productos', 'Promociones', 'Pedidos'],
      live: {
        image: fashionImage,
        detailImage: fashionDetailImage,
        nav: ['Colección', 'Productos', 'Promos', 'Pedir'],
        eyebrow: 'Moda urbana',
        heroTitle: 'Colecciones listas para comprar desde WhatsApp.',
        heroText:
          'Catálogo visual para mostrar prendas, precios, tallas y pedidos directos sin tienda online compleja.',
        primaryAction: 'Pedir por WhatsApp',
        secondaryAction: 'Ver colección',
        featureTitle: 'Productos destacados',
        featureText:
          'Cards claras para enseñar prendas, disponibilidad y precios editables.',
        items: ['Camisetas oversize', 'Jeans clásicos', 'Chaquetas ligeras'],
        offers: [
          { name: 'Outfit casual', detail: 'Combinación lista para publicar.', price: '$___' },
          { name: 'Nueva colección', detail: 'Prendas destacadas con stock visible.', price: '$___' },
          { name: 'Promo semanal', detail: 'Espacio para ofertas y combos.', price: '$___' },
        ],
      },
    },
  },
  {
    slug: 'gimnasio',
    icon: Dumbbell,
    title: 'Página para gimnasio',
    description: 'Landing con planes, entrenadores, horarios y llamada a inscripción.',
    tech: ['React', 'CSS Grid', 'Mobile'],
    tone: 'amber',
    demo: {
      businessName: 'Impulse Gym',
      headline: 'Planes claros, entrenadores visibles y más personas listas para inscribirse.',
      subtext:
        'Ideal para gimnasios, boxes y entrenadores que quieren presentar planes, horarios y beneficios.',
      cta: 'Solicitar plan',
      highlights: ['Planes mensuales', 'Horarios', 'Entrenadores'],
      stats: ['6 programas', 'Clases grupales', 'Prueba inicial'],
      sections: ['Planes', 'Rutinas', 'Entrenadores', 'Inscripción'],
      live: {
        image: gymImage,
        detailImage: gymDetailImage,
        nav: ['Planes', 'Clases', 'Entrenadores', 'Inscribirme'],
        eyebrow: 'Entrenamiento funcional',
        heroTitle: 'Entrena con planes claros y acompañamiento real.',
        heroText:
          'Landing para presentar horarios, planes, beneficios y contacto directo para nuevos inscritos.',
        primaryAction: 'Solicitar plan',
        secondaryAction: 'Ver horarios',
        featureTitle: 'Programas disponibles',
        featureText:
          'Organiza clases, objetivos y planes para que el usuario sepa por dónde empezar.',
        items: ['Fuerza', 'Funcional', 'Pérdida de grasa'],
        offers: [
          { name: 'Plan básico', detail: 'Acceso mensual en horarios seleccionados.', price: '$___' },
          { name: 'Plan completo', detail: 'Clases grupales y seguimiento.', price: '$___' },
          { name: 'Personalizado', detail: 'Rutina enfocada en objetivos concretos.', price: '$___' },
        ],
      },
    },
  },
  {
    slug: 'landing-page',
    icon: Rocket,
    title: 'Landing page',
    description: 'Página de venta enfocada en presentar una oferta y convertir visitas en contactos.',
    tech: ['React', 'CTA', 'Responsive'],
    tone: 'slate',
    demo: {
      businessName: 'Oferta Pro',
      headline: 'Una landing enfocada en explicar, convencer y convertir visitas en contactos.',
      subtext:
        'Ideal para campañas, servicios, lanzamientos y marcas personales que necesitan una página de venta clara.',
      cta: 'Quiero una landing',
      highlights: ['Propuesta clara', 'Beneficios', 'CTA visible'],
      stats: ['1 objetivo', 'Carga rápida', 'Mobile first'],
      sections: ['Hero de venta', 'Beneficios', 'Prueba social', 'CTA final'],
      live: {
        image: landingImage,
        detailImage: landingDetailImage,
        nav: ['Oferta', 'Beneficios', 'Resultados', 'Cotizar'],
        eyebrow: 'Servicio profesional',
        heroTitle: 'Convierte más visitas en mensajes de clientes interesados.',
        heroText:
          'Estructura de venta para explicar una oferta, resolver dudas y guiar al usuario hacia una acción.',
        primaryAction: 'Quiero cotizar',
        secondaryAction: 'Ver beneficios',
        featureTitle: 'Una página enfocada en conversión',
        featureText:
          'Ideal para campañas, servicios, lanzamientos, asesorías o marcas personales.',
        items: ['Mensaje claro', 'Prueba social', 'CTA constante'],
        offers: [
          { name: 'Oferta principal', detail: 'Presentación clara de un servicio.', price: '$___' },
          { name: 'Captación de leads', detail: 'Secciones para generar contactos.', price: '$___' },
          { name: 'Campaña rápida', detail: 'Página lista para anuncios y redes.', price: '$___' },
        ],
      },
    },
  },
]

export const services = [
  {
    icon: Store,
    title: 'Landing page para negocio',
    description: 'Una página enfocada en presentar tu oferta y generar contactos.',
    price: 'Desde $80',
  },
  {
    icon: Building2,
    title: 'Página web informativa',
    description: 'Secciones completas para explicar servicios, historia, ubicación y contacto.',
    price: 'Desde $140',
  },
  {
    icon: ShoppingBag,
    title: 'Catálogo de productos',
    description: 'Muestra productos, categorías y botones de pedido por WhatsApp.',
    price: 'Desde $120',
  },
  {
    icon: Sparkles,
    title: 'Página personal / portfolio',
    description: 'Una presencia profesional para mostrar experiencia, proyectos y servicios.',
    price: 'Desde $90',
  },
  {
    icon: Wrench,
    title: 'Rediseño de página existente',
    description: 'Mejora visual, estructura responsive y una experiencia más confiable.',
    price: 'Desde $100',
  },
  {
    icon: CalendarCheck,
    title: 'Mantenimiento básico',
    description: 'Actualizaciones simples de textos, imágenes, secciones y enlaces.',
    price: 'Desde $15/mes',
  },
]

export const processSteps = [
  'Me cuentas tu idea',
  'Diseño una propuesta',
  'Desarrollo la página',
  'La revisamos juntos',
  'La publicamos online',
]

export const trustItems = [
  { icon: BadgeCheck, label: 'Páginas adaptadas a tu negocio' },
  { icon: MonitorSmartphone, label: 'Diseño responsive' },
  { icon: Handshake, label: 'Comunicación directa' },
  { icon: CheckCircle2, label: 'Entrega organizada' },
]

export const socialLinks = [
  { icon: Mail, label: contact.email, href: `mailto:${contact.email}` },
  {
    icon: MessageCircle,
    label: contact.whatsappDisplay,
    href: `https://wa.me/${contact.whatsappNumber}`,
  },
]
