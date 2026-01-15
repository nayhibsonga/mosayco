# Lineamientos de SEO y Server Components

## Principio Fundamental

**Next.js 13+ usa Server Components por defecto para maximizar el SEO.** Todo componente es un Server Component a menos que se marque explícitamente con `'use client'`.

---

## ¿Por qué Server Components son mejores para SEO?

### 1. **HTML Completo en la Respuesta Inicial**
Los bots de búsqueda (Google, Bing, etc.) reciben el HTML completamente renderizado, sin necesidad de ejecutar JavaScript.

```typescript
// ✅ Server Component - Google ve el contenido inmediatamente
export const ProductCard = ({ product }: Props) => {
  return (
    <article>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <span>{product.price}</span>
    </article>
  );
};

// ❌ Client Component - Google debe ejecutar JS para ver el contenido
'use client';
import { useState } from 'react';

export const ProductCard = ({ product }: Props) => {
  const [isVisible, setIsVisible] = useState(true);
  return isVisible ? <article>...</article> : null;
};
```

### 2. **Mejor Core Web Vitals**
- **LCP (Largest Contentful Paint)**: Contenido visible más rápido
- **FID (First Input Delay)**: Menos JavaScript = interactividad más rápida
- **CLS (Cumulative Layout Shift)**: Renderizado del servidor reduce cambios de layout

### 3. **Reducción de JavaScript Bundle**
Server Components no envían código JavaScript al cliente, reduciendo el tamaño del bundle.

---

## Regla de Oro: "Server por Defecto, Client Cuando sea Necesario"

### ✅ USA Server Components para:

1. **Contenido Estático**
   ```typescript
   const Hero = ({ title, subtitle }: Props) => (
     <section>
       <h1>{title}</h1>
       <p>{subtitle}</p>
     </section>
   );
   ```

2. **Contenido Dinámico del Servidor**
   ```typescript
   const ProductList = async () => {
     const products = await fetchProducts();
     return <div>{products.map(p => <ProductCard key={p.id} product={p} />)}</div>;
   };
   ```

3. **Layouts y Estructuras**
   ```typescript
   const PageLayout = ({ children }: Props) => (
     <div className="container">
       <Header />
       <main>{children}</main>
       <Footer />
     </div>
   );
   ```

4. **Metadata y SEO Tags**
   ```typescript
   export async function generateMetadata({ params }: Props): Promise<Metadata> {
     const post = await getPost(params.slug);
     return {
       title: post.title,
       description: post.excerpt,
       openGraph: {
         images: [post.coverImage],
       },
     };
   }
   ```

### ⚠️ USA Client Components SOLO para:

1. **Interactividad con State**
   ```typescript
   'use client';
   import { useState } from 'react';
   
   const Counter = () => {
     const [count, setCount] = useState(0);
     return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
   };
   ```

2. **Event Handlers**
   ```typescript
   'use client';
   
   const ContactForm = () => {
     const handleSubmit = (e: FormEvent) => {
       e.preventDefault();
       // lógica de envío
     };
     
     return <form onSubmit={handleSubmit}>...</form>;
   };
   ```

3. **Effects y Lifecycle**
   ```typescript
   'use client';
   import { useEffect } from 'react';
   
   const Analytics = () => {
     useEffect(() => {
       trackPageView();
     }, []);
     
     return null;
   };
   ```

4. **Browser APIs**
   ```typescript
   'use client';
   
   const ThemeToggle = () => {
     const toggleTheme = () => {
       const theme = localStorage.getItem('theme');
       localStorage.setItem('theme', theme === 'dark' ? 'light' : 'dark');
     };
     
     return <button onClick={toggleTheme}>Toggle Theme</button>;
   };
   ```

5. **Context Providers (que usan state)**
   ```typescript
   'use client';
   import { createContext, useState } from 'react';
   
   export const CartContext = createContext(null);
   
   export const CartProvider = ({ children }: Props) => {
     const [items, setItems] = useState([]);
     return <CartContext.Provider value={{ items, setItems }}>{children}</CartContext.Provider>;
   };
   ```

---

## Patrón: Composición Server + Client

### ❌ MAL: Todo el componente es cliente

```typescript
'use client';
import { useState } from 'react';

export default function ProductPage({ params }: Props) {
  const [quantity, setQuantity] = useState(1);
  const product = useProduct(params.id); // Client-side fetching
  
  return (
    <main>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <div>
        <span>Cantidad: {quantity}</span>
        <button onClick={() => setQuantity(quantity + 1)}>+</button>
      </div>
    </main>
  );
}
```

**Problemas:**
- ❌ SEO degradado (contenido no está en HTML inicial)
- ❌ Todo el componente se envía al cliente
- ❌ No se puede usar `generateMetadata`
- ❌ Fetching de datos en cliente

### ✅ BIEN: Server Component con Client anidado

```typescript
// app/products/[id]/page.tsx (Server Component)
import { ProductInfo } from '@/components/organisms/ProductInfo';
import { QuantitySelector } from '@/components/molecules/QuantitySelector';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await fetchProduct(params.id);
  return {
    title: `${product.title} | Mi Tienda`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await fetchProduct(params.id); // Server-side fetching
  
  return (
    <main>
      {/* Server Component - SEO excelente */}
      <ProductInfo product={product} />
      
      {/* Client Component - solo la interactividad */}
      <QuantitySelector productId={product.id} />
    </main>
  );
}

// components/organisms/ProductInfo.tsx (Server Component)
export const ProductInfo = ({ product }: Props) => (
  <div>
    <h1>{product.title}</h1>
    <p>{product.description}</p>
    <span>{product.price}</span>
  </div>
);

// components/molecules/QuantitySelector.tsx (Client Component)
'use client';
import { useState } from 'react';

export const QuantitySelector = ({ productId }: Props) => {
  const [quantity, setQuantity] = useState(1);
  
  return (
    <div>
      <span>Cantidad: {quantity}</span>
      <button onClick={() => setQuantity(quantity + 1)}>+</button>
      <button onClick={() => setQuantity(quantity - 1)}>-</button>
    </div>
  );
};
```

**Beneficios:**
- ✅ SEO perfecto (contenido en HTML inicial)
- ✅ Metadata dinámica
- ✅ Menos JavaScript al cliente
- ✅ Fetching optimizado en servidor

---

## Estrategia por Nivel de Atomic Design

### Atoms (Átomos)

```
Button          → ⚠️  Client (onClick)
Input           → ⚠️  Client (onChange, state)
Label           → ✅ Server (solo presentación)
Typography      → ✅ Server (solo presentación)
Icon            → ✅ Server (solo presentación)
Image           → ✅ Server (next/image funciona en ambos)
Badge           → ✅ Server (solo presentación)
```

### Molecules (Moléculas)

```
FormField       → ⚠️  Client (input + validación)
Card            → ✅ Server (solo presentación)
SearchBar       → ⚠️  Client (input + interactividad)
Breadcrumb      → ✅ Server (navegación estática)
Alert           → 🔄 Híbrido (Server con botón dismiss Client)
Modal           → ⚠️  Client (state de open/close)
```

### Organisms (Organismos)

```
Header          → 🔄 Híbrido (Server con nav items Client)
Footer          → ✅ Server (contenido estático)
ProductGrid     → ✅ Server (map de Cards)
CommentSection  → 🔄 Híbrido (lista Server, form Client)
Navigation      → 🔄 Híbrido (estructura Server, hamburger Client)
Sidebar         → 🔄 Híbrido (contenido Server, toggle Client)
```

### Templates

```
PageTemplate         → ✅ Server (estructura de layout)
DashboardTemplate    → ✅ Server (composición de organismos)
AuthTemplate         → ✅ Server (estructura, forms son Client)
```

**Leyenda:**
- ✅ Server: Siempre Server Component
- ⚠️ Client: Siempre Client Component
- 🔄 Híbrido: Server Component que contiene Client Components

---

## Data Fetching: Server vs Client

### ✅ Server Component Data Fetching (Preferido)

```typescript
// app/blog/page.tsx
export default async function BlogPage() {
  // Fetching en el servidor
  const posts = await fetch('https://api.example.com/posts', {
    next: { revalidate: 3600 } // ISR: revalidar cada hora
  }).then(res => res.json());
  
  return (
    <main>
      <h1>Blog</h1>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </main>
  );
}
```

**Ventajas:**
- ✅ SEO perfecto
- ✅ No hay loading states
- ✅ Datos en el HTML inicial
- ✅ ISR para caching inteligente

### ⚠️ Client Component Data Fetching (Usar solo cuando sea necesario)

```typescript
'use client';
import { useState, useEffect } from 'react';

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch('https://api.example.com/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      });
  }, []);
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <main>
      <h1>Blog</h1>
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </main>
  );
}
```

**Desventajas:**
- ❌ SEO degradado (bots no esperan JavaScript)
- ❌ Loading states necesarios
- ❌ Contenido no en HTML inicial
- ❌ No hay ISR/SSG automático

**Cuándo usar:** Solo cuando necesites datos que cambian en tiempo real basados en interacción del usuario (ej: autocompletado de búsqueda).

---

## Metadata y SEO Tags

### ✅ Static Metadata (Server Component)

```typescript
// app/about/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre Nosotros | Mi Tienda',
  description: 'Conoce más sobre nuestra empresa',
  keywords: ['empresa', 'historia', 'valores'],
  openGraph: {
    title: 'Sobre Nosotros',
    description: 'Conoce más sobre nuestra empresa',
    images: ['/og-about.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sobre Nosotros',
    description: 'Conoce más sobre nuestra empresa',
  },
};

export default function AboutPage() {
  return <main>...</main>;
}
```

### ✅ Dynamic Metadata (Server Component)

```typescript
// app/products/[slug]/page.tsx
import type { Metadata } from 'next';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await fetchProduct(params.slug);
  
  return {
    title: `${product.name} | Mi Tienda`,
    description: product.description,
    keywords: product.tags,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image],
      type: 'product',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.description,
      images: [product.image],
    },
    alternates: {
      canonical: `https://example.com/products/${params.slug}`,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await fetchProduct(params.slug);
  return <ProductTemplate product={product} />;
}
```

### ❌ No se puede usar Metadata en Client Components

```typescript
'use client';
import type { Metadata } from 'next';

// ❌ ERROR: Metadata no funciona con 'use client'
export const metadata: Metadata = {
  title: 'Mi Página',
};

export default function MyPage() {
  return <div>...</div>;
}
```

---

## Checklist antes de Crear un Componente

### 1. Determinar si necesita ser Client Component

Pregúntate:

- [ ] ¿Usa `useState`, `useEffect`, `useReducer` u otros hooks?
- [ ] ¿Tiene event handlers (`onClick`, `onChange`, `onSubmit`)?
- [ ] ¿Usa Browser APIs (`window`, `localStorage`, `document`)?
- [ ] ¿Usa librerías que dependen del cliente (charts, maps, etc.)?

**Si todas las respuestas son NO → Es un Server Component**

### 2. ¿Puede dividirse en Server + Client?

Si respondiste SÍ arriba, pregúntate:

- [ ] ¿Puedo separar la parte interactiva del contenido SEO?
- [ ] ¿El contenido SEO puede estar en un componente padre Server?
- [ ] ¿Solo una pequeña parte necesita interactividad?

**Si SÍ → Crear Server Component wrapper con Client Component anidado**

### 3. ¿Dónde colocar `'use client'`?

```typescript
// ✅ CORRECTO - 'use client' lo más abajo posible
// components/organisms/ProductSection.tsx (Server)
import { ProductDetails } from './ProductDetails'; // Server
import { AddToCartButton } from './AddToCartButton'; // Client

export const ProductSection = ({ product }: Props) => (
  <section>
    <ProductDetails product={product} />
    <AddToCartButton productId={product.id} />
  </section>
);

// components/organisms/AddToCartButton.tsx
'use client'; // Solo aquí
import { useState } from 'react';

export const AddToCartButton = ({ productId }: Props) => {
  const [loading, setLoading] = useState(false);
  // ...
};

// ❌ INCORRECTO - 'use client' muy arriba
'use client';

export const ProductSection = ({ product }: Props) => (
  <section>
    <ProductDetails product={product} />
    <AddToCartButton productId={product.id} />
  </section>
);
```

---

## Errores Comunes y Soluciones

### Error 1: "You're importing a component that needs X. This only works in a Client Component"

```typescript
// ❌ Error
import { useState } from 'react';

export const Counter = () => {
  const [count, setCount] = useState(0);
  // ...
};
```

**Solución:** Añadir `'use client'` al inicio del archivo.

```typescript
// ✅ Correcto
'use client';
import { useState } from 'react';

export const Counter = () => {
  const [count, setCount] = useState(0);
  // ...
};
```

### Error 2: "You cannot use `generateMetadata` in a Client Component"

```typescript
// ❌ Error
'use client';
import type { Metadata } from 'next';

export const metadata: Metadata = { ... };
```

**Solución:** Remover `'use client'` o mover la metadata a un Server Component padre.

### Error 3: Componente completo es Client cuando solo necesita una parte interactiva

```typescript
// ❌ Mal - Todo es cliente
'use client';
import { useState } from 'react';

export const ProductCard = ({ product }: Props) => {
  const [isFavorite, setIsFavorite] = useState(false);
  
  return (
    <article>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <button onClick={() => setIsFavorite(!isFavorite)}>❤️</button>
    </article>
  );
};
```

**Solución:** Dividir en Server + Client Components.

```typescript
// ✅ Bien - Server Component
export const ProductCard = ({ product }: Props) => (
  <article>
    <h2>{product.title}</h2>
    <p>{product.description}</p>
    <FavoriteButton productId={product.id} />
  </article>
);

// ✅ Bien - Client Component separado
'use client';
import { useState } from 'react';

export const FavoriteButton = ({ productId }: Props) => {
  const [isFavorite, setIsFavorite] = useState(false);
  return <button onClick={() => setIsFavorite(!isFavorite)}>❤️</button>;
};
```

---

## Métricas de Éxito

Para asegurar que seguimos las mejores prácticas de SEO:

### 1. Ratio Server/Client Components
**Objetivo:** 80% Server Components, 20% Client Components

### 2. Core Web Vitals
- **LCP:** < 2.5s
- **FID:** < 100ms
- **CLS:** < 0.1

### 3. SEO Score
- **Lighthouse SEO Score:** > 95
- **Contenido Indexable:** 100% del contenido importante

### 4. Bundle Size
- **JavaScript Bundle:** Minimizar tanto como sea posible
- **First Load JS:** < 200 KB (objetivo ideal)

---

## Recursos

- [Next.js Server Components Docs](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [React Server Components](https://react.dev/reference/rsc/server-components)
- [Web.dev Core Web Vitals](https://web.dev/vitals/)
- [Google Search Central](https://developers.google.com/search/docs)
