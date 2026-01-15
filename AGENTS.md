# Mosayco Studios - Agent Instructions

## Tailwind CSS First - REGLA CRÍTICA

**USAR EXCLUSIVAMENTE TAILWIND CSS PARA TODOS LOS ESTILOS**

### ✅ Permitido

```tsx
// Clases de Tailwind directamente
<button className="px-14 py-6 bg-[#FFD600] text-black font-bold hover:bg-white transition-colors">
  Botón
</button>

// Valores arbitrarios cuando sea necesario
<div className="bg-[#FFD600] w-[450px] h-[200px]">Contenido</div>
```

### ❌ Prohibido

- NO crear archivos CSS personalizados ni clases custom
- NO usar estilos inline con style prop (excepto casos muy específicos)
- NO usar styled-components, CSS-in-JS, o CSS modules
- NO crear resets CSS que interfieran con Tailwind: `* { margin: 0; padding: 0; }`
- NO agregar margin/padding globales en globals.css

### globals.css: SOLO lo esencial

```css
@import "tailwindcss";

:root {
  /* Variables para tema */
}

body {
  /* SOLO estilos que no se pueden hacer con Tailwind */
}
```

## SEO y Server Components

- **Usar Server Components por defecto** - NO usar 'use client' a menos que sea absolutamente necesario
- SOLO usar 'use client' cuando hay:
  - useState, useEffect, u otros React hooks
  - Event handlers (onClick, onChange)
  - Browser APIs (window, localStorage)
- Componentes de presentación deben ser Server Components
- Mantener la mayor cantidad de código en el servidor para mejor SEO

## Estructura de Componentes

- Usar Atomic Design cuando sea apropiado
- Componentes en carpetas con nombre PascalCase: `components/Button/Button.tsx`
- Archivos de tipos separados: `Button.types.ts`
- Exports por index: `index.ts`

## TypeScript

- NO usar `any` - usar `unknown` o tipos específicos
- Crear interfaces para props de componentes
- Usar inferencia de tipos cuando sea posible
- Archivos `.types.ts` para tipos compartidos

## Next.js App Router

- Rutas en `app/`
- Server Components por defecto
- Client Components solo cuando sea necesario
- Usar loading.tsx y error.tsx apropiadamente
- Metadata para SEO en layout.tsx y page.tsx

## Paleta de Colores

- Negro: `#000000`
- Amarillo: `#FFD600` 
- Usar valores arbitrarios: `bg-[#FFD600]`, `text-[#000000]`

## Convenciones de Código

- Nombres descriptivos y claros
- Funciones pequeñas y enfocadas
- Comentarios solo cuando sea necesario para explicar "por qué"
- Evitar código duplicado

## Idioma en el Código - REGLA CRÍTICA

**TODO EL CÓDIGO DEBE ESTAR EN INGLÉS**

### ✅ En Inglés (Obligatorio)

- Nombres de componentes: `Navbar`, `HeroSection`, `ProjectsGrid`
- Nombres de carpetas: `components/`, `services/`, `utils/`
- Nombres de variables: `userName`, `isActive`, `projectList`
- Nombres de funciones: `handleClick`, `fetchData`, `calculateTotal`
- Nombres de clases: `UserService`, `ApiClient`
- Nombres de interfaces/tipos: `UserProps`, `ProjectData`
- Nombres de archivos: `hero-section.tsx`, `api-client.ts`
- Comentarios en el código
- Props de componentes
- Constantes y enums

### ✅ En Español (Contenido)

- Texto visible para usuarios: títulos, descripciones, botones
- Metadata SEO: titles, descriptions
- Mensajes de error al usuario
- Contenido de la página

### Ejemplos

```tsx
// ✅ CORRECTO
interface ProjectCardProps {
  title: string;        // prop en inglés
  description: string;
  category: string;
}

export default function ProjectCard({ title, description }: ProjectCardProps) {
  const isActive = true; // variable en inglés
  
  return (
    <div className="project-card">
      <h3>{title}</h3> {/* contenido en español está bien */}
      <p>Nuestros proyectos más recientes</p> {/* contenido visible en español */}
    </div>
  );
}

// ❌ INCORRECTO
interface PropsTarjetaProyecto { // interfaz en español
  titulo: string;               // prop en español
  descripcion: string;
}

function TarjetaProyecto({ titulo }: PropsTarjetaProyecto) {
  const estaActivo = true; // variable en español
  return <div>{titulo}</div>;
}
```

## Reglas de Commits

- NO modificar archivos de documentación (.md) sin solicitud explícita
- NO modificar reglas de ESLint sin solicitud explícita
- NO modificar configuraciones (tsconfig.json, etc.) sin solicitud explícita
