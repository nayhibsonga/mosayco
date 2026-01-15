# Arquitectura del Proyecto

## Principios Fundamentales

Este proyecto sigue cinco pilares fundamentales en su arquitectura:

1. **Tailwind CSS First** - Uso exclusivo de Tailwind para estilos, sin CSS personalizado
2. **Atomic Design** - Para la organización de componentes reutilizables
3. **TypeScript** - Para seguridad de tipos en todo el código
4. **SOLID Principles** - Para código mantenible y escalable
5. **SEO-First con Next.js** - Maximizar renderizado del servidor para mejor SEO

---

## 1. Tailwind CSS First

### Principio Fundamental

**USAR EXCLUSIVAMENTE TAILWIND CSS PARA TODOS LOS ESTILOS**

### Reglas Obligatorias

#### ✅ PERMITIDO

```tsx
// Usar clases de Tailwind directamente
<button className="px-14 py-6 bg-[#FFD600] text-black font-bold hover:bg-white">
  Botón
</button>

// Usar valores arbitrarios cuando sea necesario
<div className="bg-[#FFD600] text-[#000000] w-[450px]">
  Contenido
</div>

// Composición de clases con variables
const buttonClasses = "px-6 py-3 bg-blue-500 hover:bg-blue-600 transition-colors";
<button className={buttonClasses}>Botón</button>
```

#### ❌ PROHIBIDO

```css
/* NO crear archivos CSS personalizados */
.custom-button {
  padding: 1.5rem 3.5rem;
  background: #FFD600;
}

/* NO usar estilos inline (excepto style props específicos de Next.js) */
<div style={{ padding: '20px' }}>Contenido</div>

/* NO usar styled-components o CSS-in-JS */
const Button = styled.button`
  padding: 1rem 2rem;
`;

/* NO crear resets CSS globales que interfieran con Tailwind */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box; /* Esto rompe Tailwind */
}
```

### globals.css: SOLO Lo Esencial

El archivo `globals.css` debe contener **ÚNICAMENTE**:

```css
@import "tailwindcss";

:root {
  /* Variables CSS para temas/colores */
  --background: #000000;
  --foreground: #ffffff;
  --accent-yellow: #FFD600;
}

@theme inline {
  /* Configuración de tema de Tailwind */
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-accent: var(--accent-yellow);
}

body {
  /* SOLO estilos específicos de body que no se pueden hacer con Tailwind */
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-geist-sans), -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

html {
  scroll-behavior: smooth;
}
```

### ⚠️ NUNCA Hacer

1. **NO crear resets CSS universales** (`* { ... }`)
   - Tailwind ya incluye Preflight (su propio reset)
   - Los resets personalizados rompen las clases de Tailwind

2. **NO agregar margin/padding globales**
   - Interfieren con las utilidades de spacing de Tailwind

3. **NO crear clases CSS personalizadas**
   - Usar `@apply` en casos extremos si es absolutamente necesario

4. **NO mezclar CSS modules con Tailwind**
   - Puede causar conflictos de especificidad

### Casos Especiales

Si necesitas estilos que Tailwind no cubre directamente:

1. **Preferir valores arbitrarios**: `w-[450px]`, `bg-[#FFD600]`
2. **Usar plugins de Tailwind**: Antes de crear CSS personalizado
3. **Si es absolutamente necesario**: Usar `@apply` en un archivo de componente específico

```css
/* Solo si es ABSOLUTAMENTE necesario */
@layer components {
  .special-gradient {
    @apply bg-gradient-to-r from-yellow-400 to-yellow-600;
  }
}
```

---

## 2. Atomic Design

### Estructura de Carpetas

```
components/
├── atoms/           # Componentes básicos indivisibles
├── molecules/       # Combinaciones de átomos
├── organisms/       # Combinaciones complejas de moléculas y átomos
├── templates/       # Estructuras de página sin datos reales
└── pages/           # Instancias específicas de templates con datos
```

### Definiciones y Reglas

#### Atoms (Átomos)
- **Definición**: Componentes UI más pequeños e indivisibles
- **Ejemplos**: Button, Input, Label, Icon, Typography
- **Reglas**:
  - NO pueden importar otros componentes (excepto tipos)
  - Deben ser completamente reutilizables
  - Deben aceptar props para personalización
  - Deben ser puros (sin lógica de negocio)
  - Máximo 100 líneas de código

#### Molecules (Moléculas)
- **Definición**: Grupos de átomos funcionando juntos
- **Ejemplos**: FormField (Label + Input + Error), SearchBar, Card
- **Reglas**:
  - SOLO pueden importar átomos
  - Representan una función simple
  - Deben ser reutilizables en diferentes contextos
  - Lógica mínima de presentación
  - Máximo 150 líneas de código

#### Organisms (Organismos)
- **Definición**: Secciones complejas que forman interfaces distintas
- **Ejemplos**: Header, Sidebar, ProductGrid, CommentSection
- **Reglas**:
  - Pueden importar átomos, moléculas y otros organismos
  - Pueden contener lógica de negocio
  - Pueden consumir hooks y contextos
  - Representan secciones completas de UI
  - Máximo 300 líneas de código

#### Templates
- **Definición**: Estructuras de página que definen el layout
- **Ejemplos**: DashboardTemplate, AuthTemplate, ProductPageTemplate
- **Reglas**:
  - Organizan organismos en layouts
  - NO contienen datos reales (usan props o placeholders)
  - Definen la estructura visual de una página
  - Son agnósticos del contenido específico

#### Pages
- **Definición**: Instancias específicas de templates con datos reales
- **Ubicación**: `app/` (siguiendo la estructura de Next.js)
- **Reglas**:
  - Conectan templates con datos reales
  - Manejan fetching de datos y estado global
  - Interactúan con APIs y servicios

### Nomenclatura de Archivos

```typescript
// ✅ CORRECTO
components/atoms/Button/Button.tsx
components/atoms/Button/Button.types.ts
components/atoms/Button/Button.styles.ts
components/atoms/Button/index.ts

// ❌ INCORRECTO
components/Button.tsx
components/button/button.tsx
components/atoms/button.tsx
```

---

## 3. TypeScript

### Reglas Generales

1. **NO usar `any`**
   - Usar `unknown` si el tipo es realmente desconocido
   - Usar genéricos cuando sea apropiado
   - Crear tipos específicos siempre que sea posible

2. **Inferencia de tipos**
   ```typescript
   // ✅ CORRECTO - TypeScript infiere automáticamente
   const sum = (a: number, b: number) => {
     return a + b; // TypeScript infiere: number
   }
   
   // ✅ También correcto si prefieres ser explícito
   const sum = (a: number, b: number): number => {
     return a + b;
   }
   
   // ❌ INCORRECTO
   const Button = (props: any) => { ... }
   ```

3. **Usar archivos `.types.ts` separados**
   - Todos los componentes deben tener su archivo de tipos
   - Facilita la reutilización y el mantenimiento

4. **Evitar type assertions (`as`)**
   - Usar type guards cuando sea necesario
   - Preferir validación en tiempo de ejecución

5. **Props siempre tipadas**
   ```typescript
   // ✅ CORRECTO - TypeScript infiere el tipo de retorno
   export const Button: React.FC<ButtonProps> = ({ label, onClick }) => { ... }
   
   // ✅ También correcto - Tipado inline
   export const Button = ({ label, onClick }: ButtonProps) => { ... }
   
   // ❌ INCORRECTO
   export const Button = ({ label, onClick }) => { ... }
   ```

---

## 4. Principios SOLID

### S - Single Responsibility Principle (Responsabilidad Única)

**Regla**: Cada componente/función/módulo debe tener una única razón para cambiar.

```typescript
// ✅ CORRECTO - Cada componente tiene una responsabilidad
const UserAvatar: React.FC<UserAvatarProps> = ({ src, alt }) => { ... }
const UserName: React.FC<UserNameProps> = ({ name }) => { ... }
const UserProfile: React.FC<UserProfileProps> = ({ user }) => (
  <>
    <UserAvatar src={user.avatar} alt={user.name} />
    <UserName name={user.name} />
  </>
)

// ❌ INCORRECTO - Demasiadas responsabilidades
const User: React.FC = () => {
  // Fetching de datos
  // Validación
  // Renderizado
  // Manejo de errores
  // Todo en un componente
}
```

### O - Open/Closed Principle (Abierto/Cerrado)

**Regla**: Los componentes deben estar abiertos para extensión pero cerrados para modificación.

```typescript
// ✅ CORRECTO - Extensible mediante props
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  className?: string; // Permite extensión mediante CSS
}

// ✅ CORRECTO - Composición
const IconButton: React.FC<IconButtonProps> = ({ icon, ...props }) => (
  <Button {...props}>
    <Icon name={icon} />
  </Button>
)
```

### L - Liskov Substitution Principle (Sustitución de Liskov)

**Regla**: Los subtipos deben ser sustituibles por sus tipos base.

```typescript
// ✅ CORRECTO
interface ClickableProps {
  onClick: () => void;
}

const Button: React.FC<ClickableProps> = ({ onClick }) => { ... }
const Link: React.FC<ClickableProps> = ({ onClick }) => { ... }

// Ambos pueden usarse intercambiablemente donde se espere ClickableProps
```

### I - Interface Segregation Principle (Segregación de Interfaces)

**Regla**: Los clientes no deben depender de interfaces que no usan.

```typescript
// ✅ CORRECTO - Interfaces específicas
interface Clickable {
  onClick: () => void;
}

interface Hoverable {
  onHover: () => void;
}

interface Focusable {
  onFocus: () => void;
}

// Los componentes implementan solo lo que necesitan
const Button: React.FC<Clickable & Focusable> = ({ onClick, onFocus }) => { ... }

// ❌ INCORRECTO - Interfaz monolítica
interface InteractiveProps {
  onClick: () => void;
  onHover: () => void;
  onFocus: () => void;
  onBlur: () => void;
  onDoubleClick: () => void;
  // Un componente simple debe implementar todo aunque no lo use
}
```

### D - Dependency Inversion Principle (Inversión de Dependencias)

**Regla**: Depender de abstracciones, no de implementaciones concretas.

```typescript
// ✅ CORRECTO - Inyección de dependencias
interface DataFetcher {
  fetch: () => Promise<Data>;
}

const UserList: React.FC<{ fetcher: DataFetcher }> = ({ fetcher }) => {
  // Usa la abstracción, no una implementación específica
}

// ❌ INCORRECTO - Dependencia directa
const UserList: React.FC = () => {
  const data = await fetch('/api/users') // Acoplamiento directo
}
```

---

## 5. SEO-First con Next.js

### Principio Fundamental

**Next.js está diseñado para SEO y SSR (Server-Side Rendering)**. Por defecto, todos los componentes son Server Components, lo cual es ideal para SEO. Debemos evitar usar `'use client'` a menos que sea absolutamente necesario.

### Reglas Obligatorias

#### 1. Server Components por Defecto

```typescript
// ✅ CORRECTO - Server Component (por defecto)
// NO necesita 'use client'
const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
    </article>
  );
};

// ❌ INCORRECTO - No usar 'use client' sin razón
'use client';
const ProductCard = ({ product }: ProductCardProps) => { ... }
```

#### 2. Cuándo Usar 'use client'

SOLO usar `'use client'` cuando el componente necesite:

- **Interactividad del navegador**:
  - Hooks de React: `useState`, `useEffect`, `useReducer`
  - Event handlers: `onClick`, `onChange`, `onSubmit`
  - Browser APIs: `localStorage`, `window`, `document`
  - Hooks de navegación: `useSearchParams`, `usePathname` (cliente)

```typescript
// ✅ CORRECTO - 'use client' necesario para interactividad
'use client';

import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicks: {count}
    </button>
  );
};
```

#### 3. Patrón de Composición para Minimizar 'use client'

**IMPORTANTE**: Mantén los Server Components en la jerarquía superior y empuja los Client Components lo más abajo posible.

```typescript
// ✅ CORRECTO - Server Component como contenedor
// app/products/[id]/page.tsx
import { ProductInfo } from '@/components/organisms/ProductInfo';
import { AddToCartButton } from '@/components/atoms/AddToCartButton';

export default async function ProductPage({ params }: PageProps) {
  const product = await fetchProduct(params.id); // Server-side fetching
  
  return (
    <main>
      {/* Server Component - SEO friendly */}
      <ProductInfo product={product} />
      
      {/* Client Component solo donde se necesita interactividad */}
      <AddToCartButton productId={product.id} />
    </main>
  );
}

// components/atoms/AddToCartButton.tsx
'use client'; // Solo este componente necesita 'use client'

export const AddToCartButton = ({ productId }: Props) => {
  const handleClick = () => { ... };
  return <button onClick={handleClick}>Añadir al carrito</button>;
};
```

```typescript
// ❌ INCORRECTO - Todo el árbol se convierte en Client Component
'use client';

export default function ProductPage({ params }: PageProps) {
  const [product, setProduct] = useState(null);
  
  // Todo esto podría ser Server Component
  return (
    <main>
      <ProductInfo product={product} />
      <AddToCartButton productId={product.id} />
    </main>
  );
}
```

#### 4. Metadata para SEO (Server Components Only)

```typescript
// ✅ CORRECTO - Metadata en Server Component
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Producto | Mi Tienda',
  description: 'Descripción del producto para SEO',
  openGraph: {
    title: 'Producto | Mi Tienda',
    description: 'Descripción del producto para SEO',
  },
};

export default function ProductPage() { ... }
```

```typescript
// ❌ INCORRECTO - No se puede usar metadata con 'use client'
'use client';

import type { Metadata } from 'next';

export const metadata: Metadata = { ... }; // ERROR: No funciona con 'use client'

export default function ProductPage() { ... }
```

#### 5. Jerarquía Atomic Design y Server/Client Components

```
components/
├── atoms/
│   ├── Button/                    # ⚠️  Client (onClick)
│   ├── Input/                     # ⚠️  Client (onChange)
│   ├── Typography/                # ✅ Server (solo presentación)
│   └── Image/                     # ✅ Server (next/image es híbrido)
│
├── molecules/
│   ├── FormField/                 # ⚠️  Client (input + validación)
│   ├── Card/                      # ✅ Server (solo presentación)
│   └── SearchBar/                 # ⚠️  Client (interactivo)
│
├── organisms/
│   ├── Header/                    # 🔄 Híbrido (Server con Client anidado)
│   ├── ProductGrid/               # ✅ Server (map de Cards)
│   └── CommentSection/            # 🔄 Híbrido (lista Server, form Client)
│
└── templates/
    └── ProductPageTemplate/       # ✅ Server (composición de organismos)
```

**Estrategia**:
- ✅ **Server**: Componentes de presentación pura (Typography, Card, layouts)
- ⚠️ **Client**: Componentes interactivos (Button, Input, formularios)
- 🔄 **Híbrido**: Server Components que componen Client Components

#### 6. Patron: Server Component Wrapper

```typescript
// ✅ CORRECTO - Server Component que envuelve Client Components
// components/organisms/Header/Header.tsx (Server Component)

import { Logo } from '@/components/atoms/Logo'; // Server
import { NavigationMenu } from './NavigationMenu'; // Client
import { UserMenu } from './UserMenu'; // Client

export const Header = async () => {
  const user = await getCurrentUser(); // Server-side data fetching
  
  return (
    <header>
      <Logo /> {/* Server Component */}
      <NavigationMenu /> {/* Client Component */}
      <UserMenu user={user} /> {/* Client Component con datos del servidor */}
    </header>
  );
};

// components/organisms/Header/NavigationMenu.tsx
'use client'; // Solo este componente es cliente

export const NavigationMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  return <nav>...</nav>;
};
```

#### 7. Data Fetching: Server vs Client

```typescript
// ✅ CORRECTO - Fetching en Server Component
export default async function ProductsPage() {
  const products = await fetch('https://api.example.com/products', {
    next: { revalidate: 3600 } // ISR con Next.js
  }).then(res => res.json());
  
  return <ProductGrid products={products} />;
}

// ❌ INCORRECTO - Fetching en Client Component (malo para SEO)
'use client';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    fetch('https://api.example.com/products')
      .then(res => res.json())
      .then(setProducts);
  }, []);
  
  return <ProductGrid products={products} />; // Contenido no disponible en el HTML inicial
}
```

### Beneficios para SEO

1. **HTML Completo en Primera Carga**: Los bots ven todo el contenido
2. **Mejor Time to First Byte (TTFB)**: Renderizado en servidor
3. **Metadata Dinámica**: SEO personalizado por página
4. **Mejor Core Web Vitals**: Menos JavaScript al cliente
5. **Indexación Más Rápida**: Contenido disponible inmediatamente

### Checklist SEO

Antes de añadir `'use client'`, pregúntate:

- [ ] ¿Realmente necesito interactividad del navegador?
- [ ] ¿Puedo dividir este componente en Server + Client?
- [ ] ¿Los datos pueden fetchearse en el servidor?
- [ ] ¿Este contenido es importante para SEO?
- [ ] ¿Puedo usar Server Actions en lugar de event handlers?

Si respondes "no" a la primera pregunta, **NO uses** `'use client'`.

---

## Reglas de Importación

```typescript
// Orden de imports:
// 1. Librerías externas
import React from 'react';
import { useRouter } from 'next/router';

// 2. Componentes internos (de menor a mayor en jerarquía atómica)
import { Button } from '@/components/atoms/Button';
import { FormField } from '@/components/molecules/FormField';
import { Header } from '@/components/organisms/Header';

// 3. Utilidades y helpers
import { formatDate } from '@/utils/date';

// 4. Tipos
import type { User } from '@/types/user';

// 5. Estilos
import styles from './Component.module.css';
```

---

## Checklist de Revisión

Antes de crear o modificar un componente, verifica:

### Atomic Design
- [ ] ¿El componente está en la carpeta correcta según Atomic Design?
- [ ] ¿Respeta los límites de líneas de código según su nivel?
- [ ] ¿Es reutilizable en diferentes contextos?

### TypeScript
- [ ] ¿Tiene sus archivos de tipos (`*.types.ts`)?
- [ ] ¿Todas las props están tipadas?
- [ ] ¿No usa `any` ni type assertions innecesarios?

### SOLID
- [ ] ¿Tiene una única responsabilidad (SRP)?
- [ ] ¿Es extensible sin modificarlo (OCP)?
- [ ] ¿Sus interfaces son específicas y no monolíticas (ISP)?
- [ ] ¿Depende de abstracciones, no de implementaciones (DIP)?

### SEO y Next.js
- [ ] ¿Es un Server Component por defecto (sin `'use client'`)?
- [ ] Si usa `'use client'`, ¿es realmente necesario?
- [ ] ¿El contenido importante para SEO está en Server Components?
- [ ] ¿Los datos se fetchean en el servidor cuando es posible?
- [ ] ¿El componente padre es Server y solo los hijos interactivos son Client?

---

## Recursos Adicionales

- [Atomic Design por Brad Frost](https://atomicdesign.bradfrost.com/)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
