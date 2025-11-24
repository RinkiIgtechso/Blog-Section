import type { Post, FaqCategory } from "./types"

/**
 * Mock Data for Blog Module
 *
 * TODO: Replace this mock data with actual API calls to:
 * - GET /api/blog/posts (for all posts)
 * - GET /api/blog/posts/[slug] (for individual posts)
 * - GET /api/blog/faqs (for FAQ data)
 *
 * Expected API response format should match the Post and FaqCategory interfaces.
 */

export const POSTS_MOCK: Post[] = [
  {
    id: "1",
    slug: "optimizacion-flotas-2024",
    title: "Cómo optimizar la gestión de tu flotilla en 2024",
    excerpt:
      "Descubre las mejores prácticas y tecnologías para maximizar la eficiencia de tu flotilla vehicular y reducir costos operativos.",
    content: `
# Cómo optimizar la gestión de tu flotilla en 2024

La gestión eficiente de flotillas es crucial para el éxito de cualquier empresa que dependa de vehículos comerciales. En 2024, las tecnologías emergentes están transformando la forma en que las empresas administran sus flotillas.

## Principales áreas de optimización

1. **Mantenimiento Predictivo**: Utiliza sensores IoT y análisis de datos para anticipar necesidades de mantenimiento.
2. **Telemetría en Tiempo Real**: Monitorea la ubicación, consumo de combustible y comportamiento del conductor.
3. **Automatización de Procesos**: Reduce tareas manuales con workflows automatizados.
4. **Análisis de Datos**: Toma decisiones basadas en datos concretos de rendimiento.

## Beneficios tangibles

Las empresas que implementan sistemas modernos de gestión de flotillas reportan:
- Reducción del 25% en costos de mantenimiento
- Mejora del 30% en eficiencia de combustible
- Disminución del 40% en tiempo administrativo

**RENO FMS** ofrece todas estas capacidades en una plataforma integrada y fácil de usar.
    `,
    type: "article",
    tags: ["gestión de flotillas", "optimización", "tecnología"],
    publishedAt: "2024-01-15",
    category: "Gestión de Flotillas",
    author: {
      name: "Carlos Mendoza",
      avatar: "/business-person.jpg",
    },
    coverImage: "/fleet-management-technology.jpg",
    readTime: 5,
  },
  {
    id: "2",
    slug: "tendencias-leasing-2024",
    title: "Tendencias del leasing operativo en México",
    excerpt: "El mercado de leasing está evolucionando. Conoce las tendencias que están marcando el sector en 2024.",
    content: `
# Tendencias del leasing operativo en México

El leasing operativo continúa siendo una opción atractiva para empresas de todos los tamaños en México.

## Tendencias principales

- **Flexibilidad de contratos**: Mayor adaptabilidad a las necesidades del cliente
- **Sostenibilidad**: Creciente demanda de vehículos eléctricos e híbridos
- **Digitalización**: Procesos completamente digitales desde la cotización hasta la entrega

El futuro del leasing es digital y sostenible.
    `,
    type: "article",
    tags: ["leasing", "tendencias", "méxico"],
    publishedAt: "2024-01-10",
    category: "Leasing",
    author: {
      name: "Ana Rodríguez",
    },
    coverImage: "/leasing-vehicles.jpg",
    readTime: 4,
  },
  {
    id: "3",
    slug: "caso-exito-empresa-logistica",
    title: "Caso de éxito: Empresa de logística reduce costos 35%",
    excerpt:
      "Conoce cómo una empresa líder en logística transformó su operación con RENO FMS y logró resultados impresionantes.",
    content: `
# Caso de éxito: Empresa de logística reduce costos 35%

Una empresa de logística con más de 200 vehículos implementó RENO FMS y logró resultados extraordinarios en solo 6 meses.

## Resultados obtenidos

- **35% reducción en costos operativos**
- **50% menos tiempo en tareas administrativas**
- **100% visibilidad de la flotilla en tiempo real**

Este caso demuestra el poder de la transformación digital en la gestión de flotillas.
    `,
    type: "article",
    tags: ["caso de éxito", "logística", "reno fms"],
    publishedAt: "2024-01-05",
    category: "Casos de Éxito",
    coverImage: "/logistics-success.jpg",
    readTime: 6,
  },
  {
    id: "4",
    slug: "linkedin-innovacion-telematics",
    title: "La innovación en telemática está revolucionando el sector",
    excerpt: "Compartimos nuestra visión sobre cómo la telemática avanzada está transformando la gestión de flotillas.",
    content:
      "Este contenido fue originalmente publicado en LinkedIn. Haz clic en el botón para ver la publicación completa.",
    type: "linkedin",
    tags: ["telemática", "innovación", "iot"],
    publishedAt: "2024-01-20",
    linkedinUrl: "https://www.linkedin.com/feed/",
    author: {
      name: "RENO FMS Team",
    },
  },
  {
    id: "5",
    slug: "linkedin-sostenibilidad-flotas",
    title: "Sostenibilidad: El futuro de las flotillas vehiculares",
    excerpt:
      "Reflexiones sobre cómo las empresas están adoptando prácticas más sostenibles en la gestión de flotillas.",
    content:
      "Este contenido fue originalmente publicado en LinkedIn. Haz clic en el botón para ver la publicación completa.",
    type: "linkedin",
    tags: ["sostenibilidad", "medio ambiente", "vehículos eléctricos"],
    publishedAt: "2024-01-18",
    linkedinUrl: "https://www.linkedin.com/feed/",
    author: {
      name: "RENO FMS Team",
    },
  },
  {
    id: "6",
    slug: "integraciones-erp-fms",
    title: "Integración de sistemas ERP con FMS: Guía completa",
    excerpt: "Aprende cómo integrar tu sistema ERP existente con RENO FMS para maximizar la eficiencia operativa.",
    content: `
# Integración de sistemas ERP con FMS

La integración entre sistemas ERP y FMS es fundamental para obtener una visión completa del negocio.

## Beneficios clave

1. **Datos unificados**: Una sola fuente de verdad
2. **Automatización de procesos**: Menos trabajo manual
3. **Mejor toma de decisiones**: Información completa y actualizada

RENO FMS se integra fácilmente con los principales ERPs del mercado.
    `,
    type: "article",
    tags: ["erp", "integraciones", "tecnología"],
    publishedAt: "2024-01-12",
    category: "Tecnología",
    coverImage: "/erp-integration.jpg",
    readTime: 7,
  },
  // FAQs
  {
    id: "faq-1",
    slug: "cuanto-tiempo-implementacion",
    title: "¿Cuánto tiempo toma la implementación de RENO FMS?",
    excerpt: "El tiempo de implementación depende del tamaño de tu flotilla y complejidad de tus procesos.",
    content: `
El tiempo de implementación de RENO FMS varía según el tamaño de tu flotilla:

- **Flotillas pequeñas (1-20 vehículos)**: 1-2 semanas
- **Flotillas medianas (21-100 vehículos)**: 2-4 semanas
- **Flotillas grandes (100+ vehículos)**: 4-8 semanas

Nuestro equipo te acompaña en cada paso del proceso para asegurar una transición sin problemas.
    `,
    type: "faq",
    tags: ["implementación", "tiempo", "proceso"],
    publishedAt: "2024-01-01",
    category: "Implementación",
  },
  {
    id: "faq-2",
    slug: "que-incluye-licencia",
    title: "¿Qué incluye la licencia de RENO FMS?",
    excerpt: "Todas nuestras licencias incluyen acceso completo a la plataforma, soporte técnico y actualizaciones.",
    content: `
La licencia de RENO FMS incluye:

- Acceso completo a la plataforma web y móvil
- Usuarios ilimitados
- Actualizaciones automáticas
- Soporte técnico por email y chat
- Capacitación inicial
- API para integraciones
- Almacenamiento de datos históricos

Puedes elegir entre planes mensuales o anuales con descuento.
    `,
    type: "faq",
    tags: ["licencia", "precios", "características"],
    publishedAt: "2024-01-01",
    category: "Precios y Licenciamiento",
  },
  {
    id: "faq-3",
    slug: "integracion-sistemas-existentes",
    title: "¿RENO FMS se integra con mis sistemas existentes?",
    excerpt: "Sí, RENO FMS cuenta con APIs y conectores para los principales sistemas empresariales.",
    content: `
RENO FMS se integra fácilmente con:

- **ERPs**: SAP, Oracle, Microsoft Dynamics, Odoo
- **Sistemas contables**: QuickBooks, Contpaq, CONTPAQi
- **Plataformas de telemática**: Geotab, Verizon Connect, Samsara
- **CRMs**: Salesforce, HubSpot, Zoho

También ofrecemos API REST completa para integraciones personalizadas.
    `,
    type: "faq",
    tags: ["integraciones", "api", "conectores"],
    publishedAt: "2024-01-01",
    category: "Integraciones",
  },
  {
    id: "faq-4",
    slug: "soporte-tecnico-disponible",
    title: "¿Qué tipo de soporte técnico está disponible?",
    excerpt: "Ofrecemos múltiples canales de soporte para asegurar que siempre tengas ayuda cuando la necesites.",
    content: `
Nuestros canales de soporte incluyen:

- **Chat en vivo**: Lunes a viernes de 8:00 a 20:00 hrs
- **Email**: Respuesta en menos de 4 horas
- **Teléfono**: Para clientes Enterprise
- **Base de conocimientos**: Disponible 24/7
- **Capacitaciones personalizadas**: Bajo solicitud

Todos los planes incluyen soporte técnico sin costo adicional.
    `,
    type: "faq",
    tags: ["soporte", "ayuda", "capacitación"],
    publishedAt: "2024-01-01",
    category: "Soporte y SLA",
  },
  {
    id: "faq-5",
    slug: "seguridad-datos",
    title: "¿Cómo garantizan la seguridad de mis datos?",
    excerpt: "La seguridad es nuestra prioridad. Utilizamos las mejores prácticas de la industria.",
    content: `
Medidas de seguridad implementadas:

- **Encriptación**: SSL/TLS para datos en tránsito, AES-256 para datos en reposo
- **Certificaciones**: ISO 27001, SOC 2 Type II
- **Respaldos**: Backups automáticos diarios con retención de 30 días
- **Control de acceso**: Autenticación multifactor, roles y permisos granulares
- **Monitoreo**: 24/7 para detectar y prevenir amenazas

Tus datos están protegidos con los más altos estándares de seguridad.
    `,
    type: "faq",
    tags: ["seguridad", "datos", "privacidad"],
    publishedAt: "2024-01-01",
    category: "Soporte y SLA",
  },
]

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "implementacion",
    name: "Implementación",
    faqs: POSTS_MOCK.filter((p) => p.type === "faq" && p.category === "Implementación"),
  },
  {
    id: "precios",
    name: "Precios y Licenciamiento",
    faqs: POSTS_MOCK.filter((p) => p.type === "faq" && p.category === "Precios y Licenciamiento"),
  },
  {
    id: "integraciones",
    name: "Integraciones",
    faqs: POSTS_MOCK.filter((p) => p.type === "faq" && p.category === "Integraciones"),
  },
  {
    id: "soporte",
    name: "Soporte y SLA",
    faqs: POSTS_MOCK.filter((p) => p.type === "faq" && p.category === "Soporte y SLA"),
  },
]

/**
 * Helper function to get related posts based on tags
 */
export function getRelatedPosts(currentPost: Post, limit = 3): Post[] {
  return POSTS_MOCK.filter(
    (post) =>
      post.id !== currentPost.id && post.type !== "faq" && post.tags.some((tag) => currentPost.tags.includes(tag)),
  ).slice(0, limit)
}
