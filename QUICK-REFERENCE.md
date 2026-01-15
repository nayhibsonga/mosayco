# Guía Rápida de Referencia

## 🎯 Regla de Oro del Proyecto

**"Server Components por Defecto, Client Components solo cuando sea Necesario"**

## ✅ ¿Es Server Component o Client Component?

### Server Component (NO `'use client'`)
- ✅ Solo muestra contenido
- ✅ Hace fetching de datos
- ✅ No usa hooks (`useState`, `useEffect`, etc.)
- ✅ No tiene event handlers (`onClick`, etc.)
- ✅ Es importante para SEO

### Client Component (`'use client'`)
- ⚠️ Usa `useState`, `useEffect`, `useReducer`
- ⚠️ Tiene `onClick`, `onChange`, `onSubmit`
- ⚠️ Usa `localStorage`, `window`, `document`
- ⚠️ Necesita interactividad del usuario

## 🏗️ Estructura de Componentes

```
components/
├── atoms/              # Button, Input, Typography, Icon
├── molecules/          # Card, FormField, SearchBar
├── organisms/          # Header, Footer, ProductGrid
└── templates/          # PageTemplate, DashboardTemplate
```

## 📝 Checklist Rápido

### Antes de Crear un Componente

1. **¿Dónde va?**
   - Atom → Componente indivisible
   - Molecule → Grupo de atoms
   - Organism → Sección compleja
   - Template → Layout completo

2. **¿Es Server o Client?**
   - Por defecto: Server Component
   - Solo si necesita hooks/events: Client Component

3. **¿Tiene tipos?**
   - Crear archivo `.types.ts`
   - Tipar todas las props
   - NO usar `any`

4. **¿Sigue SOLID?**
   - Una responsabilidad
   - Máximo 50 líneas
   - Máximo 4 parámetros

## 💻 Código de Ejemplo

### ✅ CORRECTO: Server Component con Client anidado

```typescript
// app/products/[id]/page.tsx (Server)
export default async function ProductPage({ params }) {
  const product = await fetchProduct(params.id);
  
  return (
    <main>
      <ProductInfo product={product} /> {/* Server */}
      <AddToCartButton productId={product.id} /> {/* Client */}
    </main>
  );
}

// components/organisms/ProductInfo.tsx (Server)
export const ProductInfo = ({ product }) => (
  <div>
    <h1>{product.title}</h1>
    <p>{product.description}</p>
  </div>
);

// components/atoms/AddToCartButton.tsx (Client)
'use client';
import { useState } from 'react';

export const AddToCartButton = ({ productId }) => {
  const [loading, setLoading] = useState(false);
  return <button onClick={() => ...}>Add to Cart</button>;
};
```

### ❌ INCORRECTO: Todo es Client Component

```typescript
// ❌ NO HACER ESTO
'use client';
export default function ProductPage({ params }) {
  const [product, setProduct] = useState(null);
  
  useEffect(() => {
    fetchProduct(params.id).then(setProduct);
  }, []);
  
  return <div>...</div>;
}
```

## 📚 Archivos de Documentación

| Archivo | Para qué |
|---------|----------|
| `ARCHITECTURE.md` | Arquitectura completa del proyecto |
| `SEO-GUIDELINES.md` | Guía detallada de SEO |
| `.eslintrc.rules.md` | Explicación de reglas |
| `SETUP-SUMMARY.md` | Resumen de configuración |
| `README.md` | Documentación general |

## 🚀 Comandos Rápidos

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Linting (requiere Node 18+)
npm run lint
```

## ⚠️ Errores Comunes

### Error: "You're importing a component that needs useState"
**Solución**: Añadir `'use client'` al inicio del archivo.

### Error: "You cannot use generateMetadata in a Client Component"
**Solución**: Remover `'use client'` o mover metadata a Server Component padre.

### Warning: Componente muy grande
**Solución**: Dividir en componentes más pequeños según Atomic Design.

## 🎓 Preguntas Frecuentes

**P: ¿Cuándo usar Server Component?**  
R: Por defecto SIEMPRE, excepto cuando necesites interactividad.

**P: ¿Puedo hacer fetching en Client Component?**  
R: Sí, pero es malo para SEO. Prefiere Server Component.

**P: ¿Un organismo puede contener otros organismos?**  
R: Sí, es válido según Atomic Design.

**P: ¿Dónde pongo los tipos compartidos?**  
R: En `types/` o junto al componente en `.types.ts`.

---

**Tip**: Cuando tengas dudas, revisa `SEO-GUIDELINES.md` para ejemplos detallados.
