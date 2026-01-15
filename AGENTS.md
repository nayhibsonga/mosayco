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

## Estructura de Componentes - Atomic Design + Clean Architecture

### Atomic Design (Obligatorio)

**Estructura de carpetas:**
```
/components
  /atoms          # Componentes indivisibles (Button, Icon, Input)
  /molecules      # Combinación de átomos (SearchBar, FormField)
  /organisms      # Secciones complejas (cada una en su carpeta)
  /templates      # Layouts reutilizables
```

### Clean Architecture para TODOS los componentes (Obligatorio)

**CADA componente debe estar en su propia carpeta con barrel export:**

```
/atoms
  /Button
    ├── Button.tsx
    ├── Button.types.ts    # Si tiene props complejas
    └── index.ts           # export { default } from './Button';
  /Icon
    ├── Icon.tsx
    └── index.ts

/molecules
  /SearchBar
    ├── SearchBar.tsx
    ├── SearchBar.types.ts
    └── index.ts
  /FormField
    ├── FormField.tsx
    └── index.ts

/organisms
  /Navbar
    ├── Navbar.tsx
    ├── Navbar.types.ts    # Si es necesario
    ├── useNavbar.ts       # Si tiene lógica compleja
    └── index.ts
  /Carousel
    ├── Carousel.tsx
    ├── useCarousel.ts
    ├── types.ts
    └── index.ts

/templates
  /PageTemplate
    ├── PageTemplate.tsx
    ├── PageTemplate.types.ts
    └── index.ts
```

### Reglas de Estructura (Para TODOS los niveles)

**1. Carpeta Individual:**
- SIEMPRE crear carpeta con PascalCase para cada componente
- Archivo principal con mismo nombre: `ComponentName/ComponentName.tsx`

**2. Barrel Export (index.ts):**
```ts
// Para componentes default export
export { default } from './ComponentName';

// Para componentes named export
export { ComponentName } from './ComponentName';
export type { ComponentNameProps } from './ComponentName.types';
```

**3. Archivos de Tipos:**
- Si el componente tiene props: `ComponentName.types.ts`
- Si son tipos compartidos: `types.ts`

**4. Hooks Personalizados:**
- Organisms complejos: `useComponentName.ts`
- Solo si la lógica es reutilizable o compleja

**5. Constantes y Datos:**
- Si tiene datos estáticos: `ComponentName.constants.ts`
- Si tiene helpers: `ComponentName.helpers.ts`

### Estructura Completa de Ejemplo

```
/components
  /atoms
    /NavigationButton
      ├── NavigationButton.tsx
      ├── NavigationButton.types.ts
      └── index.ts
    /Indicators
      ├── Indicators.tsx
      └── index.ts
  
  /molecules
    /Thumbnails
      ├── Thumbnails.tsx
      ├── Thumbnails.types.ts
      └── index.ts
  
  /organisms
    /Carousel
      ├── Carousel.tsx
      ├── useCarousel.ts
      ├── types.ts
      └── index.ts
    /Hero
      ├── Hero.tsx
      └── index.ts
  
  /templates
    /PageTemplate
      ├── PageTemplate.tsx
      ├── PageTemplate.types.ts
      └── index.ts
```

### Imports Correctos

```tsx
// ✅ CORRECTO - Importar desde carpeta con barrel export
import Button from '@/app/components/atoms/Button';
import SearchBar from '@/app/components/molecules/SearchBar';
import Navbar from '@/app/components/organisms/Navbar';
import { Carousel } from '@/app/components/organisms/Carousel';

// ❌ INCORRECTO - No importar archivo específico
import Button from '@/app/components/atoms/Button/Button';
import Navbar from '@/app/components/organisms/Navbar/Navbar';
```

### Jerarquía de Dependencias

```
Templates → pueden usar → Organisms, Molecules, Atoms
Organisms → pueden usar → Molecules, Atoms
Molecules → pueden usar → Atoms
Atoms     → NO pueden usar nada (son primitivos)
```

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
