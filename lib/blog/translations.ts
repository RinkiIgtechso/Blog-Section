/**
 * Translations for Blog Module
 *
 * This file contains all text strings used in the blog module.
 * To add English translation, create an `en` object with the same structure.
 *
 * Usage example:
 * import { translations } from '@/lib/blog/translations'
 * const t = translations['es'] // or 'en' for English
 */

export const translations = {
  es: {
    blog: {
      title: "Blog & Recursos Reno FMS",
      subtitle:
        "Artículos, casos de uso, preguntas frecuentes y contenido sobre gestión de flotillas y leasing operativo.",
      searchPlaceholder: "Buscar por título, descripción o tags...",
      emptyState: "No se encontraron publicaciones que coincidan con tu búsqueda.",
      backToBlog: "Volver al blog",
      readTime: "min de lectura",
      relatedPosts: "Artículos relacionados",
      viewAll: "Ver todos",
    },
    filters: {
      all: "Todos",
      articles: "Artículos",
      faqs: "Preguntas frecuentes",
      linkedin: "LinkedIn & redes",
    },
    postTypes: {
      article: "Artículo",
      faq: "FAQ",
      linkedin: "Desde LinkedIn",
    },
    faqs: {
      title: "Preguntas Frecuentes",
      subtitle:
        "Encuentra respuestas a las preguntas más comunes sobre RENO FMS, implementación, precios, integraciones y soporte técnico.",
      notFoundTitle: "¿No encontraste lo que buscabas?",
      notFoundMessage: "Nuestro equipo de soporte está listo para ayudarte con cualquier pregunta sobre RENO FMS.",
      contactSupport: "Contactar Soporte",
      viewBlog: "Ver artículos del blog",
    },
    cta: {
      title: "¿Listo para transformar tu gestión de flotillas?",
      subtitle: "Solicita una demo personalizada y descubre cómo RENO FMS puede optimizar tus operaciones.",
      requestDemo: "Solicitar Demo",
      contactSales: "Contactar Ventas",
    },
    linkedin: {
      originallyPublished: "Este contenido fue originalmente publicado en LinkedIn",
      viewPost: "Ver publicación en LinkedIn",
    },
    notFound: {
      title: "Publicación no encontrada",
      message: "Lo sentimos, no pudimos encontrar la publicación que estás buscando.",
      backToBlog: "Volver al blog",
      goHome: "Ir al inicio",
    },
  },
}

export type Locale = keyof typeof translations
