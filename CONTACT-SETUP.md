# Configuración del Formulario de Contacto

## 🚀 Setup Rápido con Resend (GRATIS)

### 1. Crear cuenta en Resend
- Ve a [https://resend.com/](https://resend.com/)
- Crea una cuenta gratuita (100 emails/día)

### 2. Obtener API Key
1. Una vez dentro del dashboard de Resend
2. Ve a **API Keys** en el menú lateral
3. Haz clic en **Create API Key**
4. Dale un nombre (ej: "Mosayco Contact Form")
5. Copia la API key generada

### 3. Configurar Variables de Entorno
1. Crea un archivo `.env.local` en la raíz del proyecto:
```bash
cp .env.example .env.local
```

2. Edita `.env.local` y pega tu API key:
```env
RESEND_API_KEY=re_tu_api_key_aqui
```

### 4. Actualizar Email de Destino
En el archivo `/app/api/contact/route.ts`, línea 28, cambia:
```typescript
to: ['info@mosayco.com'], // Cambiar por tu email real
```

### 5. Probar el Formulario
1. Inicia el servidor de desarrollo:
```bash
npm run dev
```

2. Ve a [http://localhost:3000/contact](http://localhost:3000/contact)

3. Llena el formulario y envía

4. Verifica tu email (revisa spam si no llega)

## 📝 Notas Importantes

### Plan Gratuito de Resend
- ✅ 100 emails por día
- ✅ 3,000 emails por mes
- ✅ Solo puedes enviar desde `onboarding@resend.dev`
- ⚠️ Para usar tu propio dominio (@mosayco.com), necesitas verificarlo

### Verificar tu Dominio (Opcional)
Si quieres enviar desde `noreply@mosayco.com`:
1. Ve a **Domains** en Resend
2. Agrega tu dominio
3. Configura los registros DNS según las instrucciones
4. Una vez verificado, actualiza el `from` en `route.ts`:
```typescript
from: 'Mosayco Studios <noreply@mosayco.com>',
```

## 🎨 Características del Formulario

### Campos Incluidos
- ✅ Nombre (requerido)
- ✅ Email (requerido)
- ✅ Teléfono (opcional)
- ✅ Empresa (opcional)
- ✅ Tipo de Proyecto (requerido) - con opciones predefinidas
- ✅ Presupuesto (opcional) - con rangos
- ✅ Mensaje (requerido)

### Diseño
- 🎨 Diseño moderno y fresco
- 📱 Totalmente responsive
- ⚡ Animaciones suaves
- ✨ Estados de hover interactivos
- 📍 Información de contacto en sidebar
- 🔗 Links a redes sociales
- ✅ Feedback visual (loading, success, error)

### Email Template
- 📧 HTML email con diseño profesional
- 🎨 Colores de marca (negro y amarillo)
- 📋 Todos los campos organizados y legibles
- 🔄 Reply-to configurado al email del usuario

## 🔧 Personalización

### Cambiar Opciones del Formulario

**Tipos de Proyecto** (`ContactForm.tsx`, línea 16):
```typescript
const PROJECT_TYPES = [
  'Comercial',
  'Video Corporativo',
  'Producto',
  'Documental',
  'Evento',
  'Otro'
];
```

**Rangos de Presupuesto** (`ContactForm.tsx`, línea 25):
```typescript
const BUDGET_RANGES = [
  'Menos de $5,000',
  '$5,000 - $10,000',
  '$10,000 - $25,000',
  '$25,000 - $50,000',
  'Más de $50,000'
];
```

### Actualizar Información de Contacto
En `ContactForm.tsx`, actualiza:
- Dirección (línea 115)
- Email (línea 133)
- Teléfono (línea 153)
- Links de redes sociales (líneas 177-201)

## 🐛 Troubleshooting

### El formulario no envía
1. Verifica que `.env.local` existe y tiene la API key correcta
2. Revisa la consola del navegador para errores
3. Verifica que Resend esté funcionando en [status.resend.com](https://status.resend.com)

### No llegan los emails
1. Revisa la carpeta de spam
2. Verifica que el email de destino es correcto en `route.ts`
3. Chequea los logs en el dashboard de Resend

### Error 500
1. Asegúrate de que la API key sea válida
2. Revisa los logs del servidor (`npm run dev`)
3. Verifica que todos los campos requeridos se estén enviando

## 🚀 Alternativas a Resend

Si prefieres otro servicio:
- **SendGrid** - 100 emails/día gratis
- **Mailgun** - 5,000 emails/mes gratis
- **Amazon SES** - Muy barato pero requiere AWS
- **Nodemailer** - Usa tu propio servidor SMTP

Solo necesitas cambiar la implementación en `/app/api/contact/route.ts`
