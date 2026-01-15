# Mosayco

Proyecto Next.js construido con arquitectura limpia, Atomic Design, TypeScript y optimizado para SEO.

## Principios Arquitectónicos

Este proyecto sigue cuatro pilares fundamentales:

1. **Atomic Design** - Organización de componentes reutilizables
2. **TypeScript** - Seguridad de tipos en todo el código
3. **SOLID Principles** - Código mantenible y escalable
4. **SEO-First** - Server Components por defecto para máximo SEO

## Estructura del Proyecto

```
mosayco/
├── app/                    # Next.js App Router (Pages)
├── components/             # Componentes organizados por Atomic Design
│   ├── atoms/             # Componentes básicos (Button, Input, Typography)
│   ├── molecules/         # Combinaciones de átomos (Card, FormField)
│   ├── organisms/         # Secciones complejas (Header, Footer, ProductGrid)
│   └── templates/         # Estructuras de página
├── ARCHITECTURE.md        # Documentación completa de arquitectura
├── SEO-GUIDELINES.md      # Guía de SEO y Server/Client Components
├── .eslintrc.rules.md     # Explicación de reglas de ESLint
└── eslint.config.mjs      # Configuración de ESLint
```

## Requisitos

- **Node.js**: 18+ (requerido por Next.js 16 y ESLint 9)
- **npm**: 8+

## Instalación

```bash
# Instalar dependencias
npm install

# Verificar versión de Node
node --version  # Debe ser >= 18

# Si tienes Node 16, actualiza a Node 20 LTS
```

## Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Ejecutar en producción
npm start

# Linting (requiere Node 18+)
npm run lint
```

## Reglas de Desarrollo

### 1. Atomic Design

Todos los componentes deben organizarse según Atomic Design:

- **Atoms**: Componentes indivisibles (Button, Input, Label)
- **Molecules**: Grupos de átomos (FormField, Card)
- **Organisms**: Secciones complejas (Header, ProductGrid)
- **Templates**: Estructuras de página
- **Pages**: En `/app` siguiendo App Router de Next.js

### 2. TypeScript

- ❌ NO usar `any`
- ✅ Tipos explícitos en funciones
- ✅ Archivo `.types.ts` para cada componente
- ✅ Props siempre tipadas

### 3. SOLID Principles

- **SRP**: Máximo 50 líneas por función, complejidad ≤ 10
- **OCP**: Componentes extensibles mediante props
- **LSP**: Componentes intercambiables
- **ISP**: Interfaces específicas, no monolíticas
- **DIP**: Inyección de dependencias

### 4. SEO-First (IMPORTANTE)

**Regla de Oro**: Server Components por defecto, Client Components solo cuando sea necesario.

#### ✅ Server Components para:
- Contenido estático y SEO
- Data fetching de APIs
- Metadata y tags
- Layouts y estructuras

#### ⚠️ Client Components (`'use client'`) SOLO para:
- `useState`, `useEffect`, hooks de React
- Event handlers (`onClick`, `onChange`)
- Browser APIs (`localStorage`, `window`)

**Ejemplo correcto**:

```typescript
// ✅ Server Component (página)
export default async function ProductPage({ params }) {
  const product = await fetchProduct(params.id); // Server-side
  
  return (
    <main>
      <ProductInfo product={product} /> {/* Server */}
      <AddToCartButton productId={product.id} /> {/* Client */}
    </main>
  );
}
```

**Ver `SEO-GUIDELINES.md` para más detalles.**

## Documentación

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Arquitectura completa del proyecto
- **[SEO-GUIDELINES.md](./SEO-GUIDELINES.md)** - Guía detallada de SEO con Next.js
- **[.eslintrc.rules.md](./.eslintrc.rules.md)** - Explicación de reglas de ESLint
- **[SETUP-SUMMARY.md](./SETUP-SUMMARY.md)** - Resumen de configuración

## Checklist antes de Crear Componentes

- [ ] ¿Está en la carpeta correcta de Atomic Design?
- [ ] ¿Tiene archivo `.types.ts`?
- [ ] ¿Las props están tipadas?
- [ ] ¿NO usa `any`?
- [ ] ¿Tiene una única responsabilidad?
- [ ] **¿Es Server Component por defecto?**
- [ ] **Si usa `'use client'`, ¿es realmente necesario?**
- [ ] **¿El contenido SEO está en Server Components?**

## Recursos

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Atomic Design](https://atomicdesign.bradfrost.com/)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/)

## Deploy

Este proyecto está optimizado para deployment en Vercel:

```bash
# Vercel CLI
vercel

# O desde el dashboard de Vercel
# https://vercel.com/new
```

---

**Estado del Proyecto**: Configuración inicial completada ✅  
**Próximo paso**: Crear estructura de componentes y empezar desarrollo
