# RENO FMS - Blog Module

Módulo completo de blog desarrollado para RENO FMS con Next.js 16, TypeScript y Tailwind CSS.

## 📋 Características

- ✅ Blog completo con artículos, FAQs y contenido de LinkedIn
- ✅ Búsqueda y filtrado en tiempo real
- ✅ Diseño responsive y accesible
- ✅ SEO optimizado con metadata dinámica
- ✅ Sistema de tags y categorías
- ✅ Artículos relacionados basados en tags
- ✅ Componentes reutilizables y bien tipados
- ✅ Datos mock para desarrollo frontend
- ✅ Preparado para i18n (español/inglés)

## 🗂️ Estructura de archivos

\`\`\`
app/
├── blog/
│   ├── page.tsx              # Listado principal de blog
│   ├── [slug]/page.tsx       # Detalle de publicación
│   ├── faqs/page.tsx         # Página de preguntas frecuentes
│   └── not-found.tsx         # Página 404 para posts

components/
├── blog/
│   ├── BlogLayout.tsx        # Layout principal con navbar y footer
│   ├── PostCard.tsx          # Tarjeta de post
│   ├── PostList.tsx          # Grid de posts
│   ├── PostFilters.tsx       # Filtros por tipo
│   ├── SearchBar.tsx         # Barra de búsqueda
│   ├── FaqAccordion.tsx      # Acordeón de FAQs
│   ├── RelatedPosts.tsx      # Sección de posts relacionados
│   ├── Tag.tsx               # Componente de tag
│   └── SectionTitle.tsx      # Títulos de sección
└── layout/
    ├── Navbar.tsx            # Navegación principal
    └── Footer.tsx            # Pie de página

lib/blog/
├── types.ts                  # Tipos TypeScript
├── mockData.ts              # Datos de ejemplo
└── translations.ts          # Strings de traducción
\`\`\`

## 🚀 Rutas implementadas

- `/blog` - Listado principal con búsqueda y filtros
- `/blog/[slug]` - Detalle de publicación individual
- `/blog/faqs` - Página dedicada de preguntas frecuentes

## 🎨 Diseño

El módulo respeta completamente la identidad visual de RENO FMS:

- **Colores primarios:**
  - Verde lima: `#7FA900` (oklch(0.65 0.15 120))
  - Teal oscuro: `#2C5F5D` (oklch(0.35 0.04 200))
  - Fondo beige: `oklch(0.98 0.005 95)`

- **Tipografía:** Geist Sans
- **Componentes:** shadcn/ui
- **Framework CSS:** Tailwind CSS v4

## 🔌 Integración con Backend

### Endpoints esperados

El código está preparado para conectarse con estos endpoints:

\`\`\`typescript
// GET /api/blog/posts
// Retorna: Post[]
// Parámetros opcionales: ?type=article|faq|linkedin&tag=nombre

// GET /api/blog/posts/[slug]
// Retorna: Post

// GET /api/blog/faqs
// Retorna: FaqCategory[]
\`\`\`

### Estructura de datos esperada

Ver `lib/blog/types.ts` para las definiciones completas de TypeScript.

Ejemplo de respuesta de API:

\`\`\`json
{
  "id": "1",
  "slug": "optimizacion-flotas-2024",
  "title": "Cómo optimizar la gestión de tu flotilla en 2024",
  "excerpt": "Descubre las mejores prácticas...",
  "content": "<HTML content>",
  "type": "article",
  "tags": ["gestión de flotillas", "optimización"],
  "publishedAt": "2024-01-15",
  "category": "Gestión de Flotillas",
  "coverImage": "/images/blog/post-1.jpg",
  "readTime": 5,
  "author": {
    "name": "Carlos Mendoza",
    "avatar": "/images/authors/carlos.jpg"
  }
}
\`\`\`

## 🔍 Búsqueda y filtrado

Actualmente implementado en el cliente:

\`\`\`typescript
// Busca en: title, excerpt, tags
// Filtra por: type (article, faq, linkedin)
\`\`\`

Para producción, se recomienda implementar búsqueda del lado del servidor para mejor rendimiento.

## 🌐 Internacionalización

El archivo `lib/blog/translations.ts` contiene todas las cadenas de texto.

Para añadir inglés:

\`\`\`typescript
export const translations = {
  es: { /* español */ },
  en: { /* english */ }
}
\`\`\`

## 📱 Responsive

Todos los componentes son completamente responsive:

- Mobile: diseño de 1 columna
- Tablet: diseño de 2 columnas
- Desktop: diseño de 3 columnas

## ♿ Accesibilidad

- Etiquetas semánticas HTML5
- Atributos ARIA donde corresponde
- Navegación por teclado
- Contraste de colores WCAG AA

## 🧪 Testing

Los componentes están listos para testing. Ejemplo con React Testing Library:

\`\`\`typescript
import { render, screen } from '@testing-library/react'
import { PostCard } from '@/components/blog/PostCard'

test('renders post title', () => {
  render(<PostCard post={mockPost} />)
  expect(screen.getByText(mockPost.title)).toBeInTheDocument()
})
\`\`\`

## 📝 Próximos pasos para backend

1. **Crear endpoints API** siguiendo la estructura en `lib/blog/types.ts`
2. **Reemplazar imports** de `mockData.ts` con llamadas API
3. **Implementar CMS** (opcional): Contentful, Strapi, Sanity, etc.
4. **Configurar búsqueda** del lado del servidor (opcional)
5. **Agregar caché** para mejor rendimiento
6. **Configurar analytics** para trackear visitas

## 🛠️ Scripts útiles

\`\`\`bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Preview de producción
npm run start

# Linting
npm run lint
\`\`\`

## 📦 Dependencias principales

- Next.js 16
- React 19
- TypeScript 5
- Tailwind CSS 4
- shadcn/ui
- Lucide Icons

## 📄 Licencia

Propiedad de RENO FMS. Todos los derechos reservados.

---

**Desarrollado por v0 para RENO FMS** 🚀
