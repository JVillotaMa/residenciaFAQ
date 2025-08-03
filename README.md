# Residencia Florentino Cuevillas - Preguntas Frecuentes

Aplicación web moderna y profesional para gestionar y mostrar las preguntas frecuentes de la Residencia Florentino Cuevillas en Ourense, Galicia.

## 🏗️ Arquitectura

La aplicación está construida con una arquitectura moderna y escalable:

- **Frontend**: Next.js 15 con TypeScript y Tailwind CSS
- **Backend**: Next.js API Routes (integradas)
- **Componentes**: Arquitectura modular y reutilizable
- **Estado**: Hooks personalizados para gestión de estado
- **Diseño**: Interfaz profesional y elegante

## 🚀 Características

### Frontend Profesional
- ✅ Interfaz moderna y responsive con gradientes elegantes
- ✅ Header institucional con información de contacto
- ✅ Footer profesional con enlaces útiles
- ✅ Búsqueda en tiempo real con diseño mejorado
- ✅ Filtrado por categorías con botones elegantes
- ✅ Animaciones suaves y transiciones profesionales
- ✅ Accesibilidad completa (ARIA labels)
- ✅ Estados de carga y error con diseño profesional
- ✅ Paleta de colores institucional (azul corporativo)

### Backend Integrado
- ✅ API Routes de Next.js (sin servidor separado)
- ✅ Filtrado por categorías
- ✅ Búsqueda por texto
- ✅ Manejo de errores robusto
- ✅ Datos simulados realistas
- ✅ TypeScript compartido

## 🎨 Guía de Iconos Institucionales

### Iconos de la Xunta de Galicia

**Ubicaciones recomendadas:**

1. **Header Principal** (`src/components/Header.tsx`)
   - Escudo institucional en la esquina superior izquierda
   - Tamaño: 24x24px (w-6 h-6)
   - Color: Blanco sobre fondo azul corporativo (#009EE0)
   - Ubicación: Junto al nombre de la residencia

2. **Footer** (`src/components/Footer.tsx`)
   - Logo pequeño en la sección de copyright
   - Tamaño: 16x16px (w-4 h-4)
   - Color: Blanco sobre fondo azul corporativo
   - Ubicación: Antes del texto "Xunta de Galicia"

3. **Favicon** (`public/favicon.ico`)
   - Escudo de Galicia como favicon del sitio
   - Tamaño: 32x32px
   - Formato: ICO o SVG

### Iconos de la Residencia

**Ubicaciones recomendadas:**

1. **Header Principal** (`src/components/Header.tsx`)
   - Logo de la residencia junto al escudo institucional
   - Tamaño: 32x32px (w-8 h-8)
   - Ubicación: Entre el escudo y el nombre

2. **Página Principal** (`src/app/page.tsx`)
   - Logo grande en la sección hero (si se añade)
   - Tamaño: 64x64px (w-16 h-16)
   - Ubicación: Centrado en la parte superior

3. **Componentes de FAQ** (`src/components/FAQList.tsx`)
   - Icono de pregunta en el header de la sección
   - Tamaño: 24x24px (w-6 h-6)
   - Color: Azul corporativo (#009EE0)

### Especificaciones Técnicas

**Formatos recomendados:**
- **SVG**: Para iconos vectoriales (escalables)
- **PNG**: Para iconos con transparencia
- **ICO**: Para favicon

**Colores institucionales:**
- **Azul Corporativo**: #009EE0 (Pantone Process Cyan C)
- **Blanco**: #FFFFFF
- **Gris Oscuro**: #333333 (para texto)

**Tamaños estándar:**
- **Pequeño**: 16x16px (w-4 h-4)
- **Mediano**: 24x24px (w-6 h-6)
- **Grande**: 32x32px (w-8 h-8)
- **Extra Grande**: 64x64px (w-16 h-16)

### Implementación en Código

```tsx
// Ejemplo de implementación en Header.tsx
<div className="flex items-center space-x-4">
  {/* Escudo de la Xunta */}
  <div className="bg-[#009EE0] p-2">
    <img 
      src="/icons/xunta-shield.svg" 
      alt="Escudo de la Xunta de Galicia"
      className="w-6 h-6"
    />
  </div>
  
  {/* Logo de la Residencia */}
  <img 
    src="/icons/residencia-logo.svg" 
    alt="Logo Residencia Florentino Cuevillas"
    className="w-8 h-8"
  />
  
  {/* Información institucional */}
  <div>
    <h1 className="text-lg font-bold text-[#009EE0]">
      Residencia Florentino Cuevillas
    </h1>
    <p className="text-sm text-gray-600">Xunta de Galicia • Ourense</p>
  </div>
</div>
```

### Estructura de Archivos de Iconos

```
public/
├── icons/
│   ├── xunta-shield.svg          # Escudo oficial de la Xunta
│   ├── residencia-logo.svg       # Logo de la residencia
│   ├── favicon.ico              # Favicon del sitio
│   └── favicon.svg              # Favicon en formato SVG
```

## 📁 Estructura del Proyecto

```
residencia/
├── src/
│   ├── app/                 # Páginas y API Routes de Next.js
│   │   ├── api/            # API Routes
│   │   │   └── faqs/       # Endpoints de FAQs
│   │   ├── page.tsx        # Página principal
│   │   ├── layout.tsx      # Layout principal
│   │   └── globals.css     # Estilos globales
│   ├── components/          # Componentes React
│   │   ├── Header.tsx      # Header institucional
│   │   ├── Footer.tsx      # Footer profesional
│   │   ├── FAQItem.tsx     # Componente de pregunta individual
│   │   ├── FAQList.tsx     # Lista principal de FAQs
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorMessage.tsx
│   ├── hooks/              # Hooks personalizados
│   │   └── useFAQs.ts
│   ├── services/           # Servicios de API
│   │   └── faqService.ts
│   ├── types/              # Tipos TypeScript
│   │   └── faq.ts
│   └── data/               # Datos simulados
│       └── faqs.ts
├── public/                 # Archivos estáticos
│   └── icons/             # Iconos institucionales
├── package.json
└── README.md
```

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone <repository-url>
cd residencia

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🚀 Ejecutar la Aplicación

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm run build
npm start
```

## 📚 API Endpoints

### Obtener todas las FAQs
```
GET /api/faqs
```

### Buscar FAQs
```
GET /api/faqs?q=wifi
```

### Filtrar por categoría
```
GET /api/faqs?category=Horarios
```

## 🎨 Componentes Principales

### Header
Header institucional con:
- Logo y nombre de la residencia
- Información de contacto
- Diseño profesional con gradientes
- Responsive design

### Footer
Footer profesional con:
- Información institucional
- Enlaces rápidos
- Información de contacto
- Políticas y términos

### FAQItem
Componente individual mejorado con:
- Diseño de cards elegantes
- Animaciones suaves
- Badges de categorías
- Iconos dinámicos
- Hover effects profesionales

### FAQList
Componente principal mejorado con:
- Header con icono y descripción
- Búsqueda centrada y elegante
- Filtros de categorías con diseño mejorado
- Estados vacíos con iconos
- Contador de resultados estilizado

## 🔧 Tecnologías Utilizadas

### Frontend
- **Next.js 15**: Framework React con App Router
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Framework de estilos con diseño personalizado
- **React Hooks**: Gestión de estado

### Backend
- **Next.js API Routes**: Backend integrado
- **TypeScript**: Tipado compartido
- **Manejo de errores**: Robusto y profesional

## 🎯 Prácticas de Código Limpio

### Frontend
- ✅ Componentes modulares y reutilizables
- ✅ Separación de responsabilidades
- ✅ Hooks personalizados para lógica de negocio
- ✅ Tipos TypeScript bien definidos
- ✅ Manejo de errores robusto
- ✅ Accesibilidad (ARIA labels)
- ✅ Diseño responsive y profesional

### Backend
- ✅ API Routes modulares
- ✅ Manejo de errores centralizado
- ✅ Validación de entrada
- ✅ Respuestas consistentes
- ✅ TypeScript compartido

## 🎨 Diseño Profesional

### Paleta de Colores
- **Azul Corporativo**: #1e40af (confianza y profesionalismo)
- **Grises Elegantes**: Para texto y fondos
- **Acentos Dorados**: #f59e0b (elementos destacados)

### Elementos Visuales
- Gradientes sutiles y elegantes
- Sombras suaves y profesionales
- Bordes redondeados modernos
- Animaciones fluidas
- Iconos SVG personalizados

### Tipografía
- Jerarquía clara de títulos
- Espaciado profesional
- Legibilidad optimizada

## 🚀 Despliegue

### Vercel (Recomendado)
```bash
npm run build
# Desplegar en Vercel
```

### Otros Proveedores
- Netlify
- Railway
- Heroku

## 📝 Datos Simulados

La aplicación incluye 15 preguntas frecuentes realistas sobre:
- Horarios de la residencia
- Sistema de comidas
- Conectividad WiFi
- Normas de convivencia
- Servicios disponibles
- Mantenimiento
- Espacios de estudio
- Transporte y parking
- Actividades sociales
- Comodidades

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👥 Contacto

Residencia Florentino Cuevillas - Ourense, Galicia
- Email: info@residenciaflorentino.es
- Teléfono: +34 988 XXX XXX
- Dirección: Ourense, Galicia
