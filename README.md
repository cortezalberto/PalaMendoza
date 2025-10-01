# Dashboard Administrativo - Sistema de Gestión de Restaurante

Sistema de gestión completo para restaurantes construido con TypeScript, Vite y Tailwind CSS.

**✨ Funciona con datos mock JSON - No requiere backend**

## 🚀 Inicio Rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm run dev
```

**🎉 ¡Listo!** Abre `http://localhost:3000` y explora el dashboard.

📖 **Ver [GUIA_INICIO.md](GUIA_INICIO.md) para instrucciones completas**

---

## 🚀 Stack Tecnológico

- **HTML5, CSS3**
- **TypeScript 5.3** - Tipado estático completo
- **Vite 5** - Build tool moderno
- **Tailwind CSS 3.4** - Framework CSS utility-first
- **Datos Mock JSON** - Sin necesidad de backend

## 📋 Comandos Disponibles

```bash
# Desarrollo con hot-reload
npm run dev

# Verificar tipos TypeScript
npm run type-check

# Ejecutar linter
npm run lint

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🏗️ Estructura del Proyecto

```
src/
├── types/              # Interfaces TypeScript
├── services/           # Servicios API
├── components/
│   ├── forms/          # Formularios reutilizables
│   ├── tables/         # Tablas con paginación
│   ├── ui/             # Componentes UI
│   └── layout/         # Header, Sidebar, Footer
├── pages/              # Páginas principales
├── utils/              # Helpers y validaciones
├── router/             # Routing
└── styles/             # Estilos globales
```

## 🎯 Módulos Principales

- **Autenticación** - Login con JWT
- **Empresas** - CRUD de empresas
- **Sucursales** - Gestión de sucursales por empresa
- **Promociones** - Sistema de ofertas y descuentos
- **Artículos** - Catálogo de productos
- **Clientes** - Base de datos de clientes
- **Categorías** - Organización de productos
- **Dashboard** - Métricas y reportes

## 🔗 API Backend

- **Base URL:** `http://localhost:8080/api/v1`
- **Swagger UI:** `http://localhost:8080/swagger-ui.html`
- **H2 Console:** `http://localhost:8080/h2-console`

## 📝 Documentación

Este proyecto cuenta con dos documentos complementarios que definen el sistema completo:

### 📋 [HISTORIAS_DASHBOARD.md](./HISTORIAS_DASHBOARD.md) - **QUÉ Construir**
- **Propósito:** Define las funcionalidades desde la perspectiva del negocio
- **Audiencia:** Product Owner, Stakeholders, Equipo de Desarrollo
- **Contenido:**
  - 30 Historias de Usuario con criterios de aceptación
  - Estimaciones en Story Points (140 puntos totales)
  - Plan de 5 Sprints
  - Priorización (Alta/Media/Baja)
  - Matriz de trazabilidad funcional

### 🔧 [dashboard.md](./dashboard.md) - **CÓMO Construirlo**
- **Propósito:** Guía técnica completa de implementación
- **Audiencia:** Desarrolladores Frontend
- **Contenido:**
  - Arquitectura detallada del proyecto
  - Código TypeScript completo y funcional
  - Servicios API con todos los endpoints
  - Componentes UI implementados
  - Formularios dinámicos con validaciones
  - Sistema de filtros avanzados
  - Manejo de errores y optimizaciones

### 🎯 Relación entre Documentos

```
HISTORIAS_DASHBOARD.md          dashboard.md
(Vista de Producto)             (Vista Técnica)
        ↓                              ↓
   ┌─────────┐                  ┌─────────┐
   │  HU-001 │ ───────────────→ │ Login   │
   │  HU-003 │ ───────────────→ │ Empresas│
   │  HU-011 │ ───────────────→ │Promocion│
   └─────────┘                  └─────────┘

   Define REQUISITOS      →     Define IMPLEMENTACIÓN
```

### 🔗 [MATRIZ_TRAZABILIDAD.md](./MATRIZ_TRAZABILIDAD.md) - **Mapeo Completo**
Documento que relaciona cada Historia de Usuario con su implementación técnica específica, incluyendo archivos, líneas de código y estado de completitud.

## 🎨 Características

- ✅ TypeScript con configuración estricta
- ✅ Diseño responsive (móvil, tablet, desktop)
- ✅ Componentes reutilizables
- ✅ Sistema de notificaciones
- ✅ Loading states
- ✅ Validaciones en tiempo real
- ✅ Filtros dinámicos avanzados

## 🛠️ Desarrollo

El proyecto usa Vite con Hot Module Replacement (HMR) para desarrollo rápido.

## 📄 Licencia

Proyecto educativo para aprendizaje de TypeScript y arquitectura frontend moderna.
