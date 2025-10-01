# 🚀 Guía de Inicio Rápido - Dashboard Restaurante

## ✨ Proyecto Completamente Funcional con Datos Mock

Este proyecto está configurado para funcionar **sin necesidad del backend Spring Boot**. Utiliza archivos JSON locales para simular la API.

---

## 📋 Requisitos Previos

- **Node.js** 18+ y **npm** instalados
- Editor de código (VS Code recomendado)

---

## 🎯 Instalación y Ejecución

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Ejecutar en Modo Desarrollo

```bash
npm run dev
```

El navegador se abrirá automáticamente en `http://localhost:3000`

### 3. Comandos Disponibles

```bash
# Desarrollo con hot-reload
npm run dev

# Verificar tipos TypeScript
npm run type-check

# Lint del código
npm run lint

# Build para producción
npm run build

# Preview del build
npm run preview
```

---

## 📂 Datos Mock Incluidos

Los archivos JSON están en `public/data/`:

- **empresas.json** → 4 empresas de prueba
- **sucursales.json** → 5 sucursales distribuidas
- **promociones.json** → 11 promociones (vigentes, vencidas y futuras)
- **articulos.json** → 5 artículos de ejemplo
- **categorias.json** → 6 categorías

### Datos de Prueba Destacados

#### Empresas:
1. **TechFood Solutions** (2 sucursales, 5 promociones)
2. **Burger Master** (1 sucursal, 2 promociones)
3. **Pizza Express** (1 sucursal, 1 promoción)
4. **Café Delicias** (1 sucursal, 1 promoción)

#### Promociones Especiales:
- **Promoción Vigente**: "Happy Hour Centro" (activa todo 2025)
- **Promoción Vencida**: "Promo Vencida Test" (2024, para testing)
- **Promoción Futura**: "Promo Futura Test" (2026, para testing)

---

## 🗺️ Navegación del Dashboard

### Página Principal (`/`)
- Vista general con cards clicables
- Navegación a Empresas, Sucursales y Promociones

### Empresas (`/empresas`)
- Lista completa de empresas
- Información: ID, Nombre, Razón Social, CUIL, Estado

### Sucursales (`/sucursales`)
- Lista de todas las sucursales
- Información: Nombre, Empresa, Dirección, Horario, Promociones

### Promociones (`/promociones`) ⭐ **Funcionalidad Principal**
- **Filtros Dinámicos:**
  - Por Empresa (carga sucursales automáticamente)
  - Por Sucursal (filtrada por empresa seleccionada)
  - Por Estado (todas/vigentes/vencidas/futuras)
  - Por Tipo (PROMOCION1/HAPPYHOUR/DESCUENTO)
- **Ver Solo Vigentes:** Botón de acceso rápido
- **Badges en Tiempo Real:** Calcula si la promoción está vigente según fecha/hora actual

---

## 🎨 Características Implementadas

### ✅ Jerarquía Empresa → Sucursal → Promoción
- Filtro de sucursales basado en empresa seleccionada
- Promociones agrupadas por empresa y sucursal

### ✅ Cálculo de Vigencia en Tiempo Real
- Estados: **Vigente** (verde), **Vencida** (roja), **Futura** (azul)
- Basado en fecha y hora actual del navegador

### ✅ Sistema de Notificaciones
- Toasts animados en esquina superior derecha
- Tipos: success, error, warning, info

### ✅ Loading States
- Spinners durante carga de datos
- Feedback visual en todas las operaciones

### ✅ Diseño Responsive
- Funciona en móvil, tablet y desktop
- Tailwind CSS utilities

---

## 🧪 Probar Funcionalidades Clave

### 1. Filtro por Empresa → Sucursal
1. Ir a `/promociones`
2. Seleccionar "TechFood Solutions" en filtro de Empresa
3. Observar que el selector de Sucursal se carga con "Sucursal Centro" y "Sucursal Norte"
4. Seleccionar "Sucursal Centro"
5. Ver solo las 3 promociones de esa sucursal

### 2. Ver Solo Vigentes
1. Click en botón "Ver Solo Vigentes"
2. Se muestran solo las 9 promociones vigentes (excluye vencidas y futuras)

### 3. Filtro por Tipo
1. Seleccionar "HAPPYHOUR" en filtro de Tipo
2. Ver solo las 2 promociones tipo Happy Hour

### 4. Estados en Tiempo Real
- **Vigente**: Promociones de 2025 (verde)
- **Vencida**: "Promo Vencida Test" de 2024 (roja)
- **Futura**: "Promo Futura Test" de 2026 (azul)

---

## 📊 Arquitectura del Proyecto

```
src/
├── types/              # Interfaces TypeScript
│   ├── api.ts
│   ├── empresa.ts
│   ├── sucursal.ts
│   ├── promocion.ts
│   └── index.ts
├── services/           # Servicios que consumen JSON
│   ├── mock-api.ts     # Servicio mock base
│   ├── empresas.service.ts
│   ├── sucursales.service.ts
│   ├── promociones.service.ts
│   └── index.ts
├── components/
│   └── ui/             # Componentes reutilizables
│       ├── notification.ts
│       └── loading.ts
├── pages/              # Páginas principales
│   ├── empresas.ts
│   ├── sucursales.ts
│   └── promociones.ts
├── router/             # Sistema de routing
│   └── router.ts
├── utils/              # Utilidades
│   └── date-helpers.ts
├── styles/             # Estilos CSS
│   └── main.css
└── main.ts             # Punto de entrada
```

---

## 🔧 Modificar Datos Mock

### Agregar una nueva empresa:

Editar `public/data/empresas.json`:

```json
{
  "id": 5,
  "nombre": "Nueva Empresa",
  "razonSocial": "Nueva Empresa S.A.",
  "cuil": 20789012345,
  "eliminado": false
}
```

### Agregar una nueva promoción:

Editar `public/data/promociones.json`:

```json
{
  "id": 12,
  "nombre": "Mi Nueva Promoción",
  "denominacion": "Descripción de la promo",
  "fechaDesde": "2025-01-01",
  "fechaHasta": "2025-12-31",
  "horaDesde": "10:00",
  "horaHasta": "22:00",
  "precioDescuento": 100.0,
  "precioPromocional": 300.0,
  "tipoPromocion": "PROMOCION1",
  "eliminado": false,
  "sucursalId": 1,
  "sucursal": "Sucursal Centro",
  "empresaId": 1,
  "empresa": "TechFood Solutions",
  "articulos": [],
  "imagenes": [],
  "vigente": true
}
```

**Importante:** Actualizar el navegador (F5) después de modificar JSONs.

---

## 🐛 Troubleshooting

### El proyecto no compila
```bash
# Limpiar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Error de tipos TypeScript
```bash
# Verificar errores
npm run type-check
```

### Los datos no cargan
- Verificar que los archivos JSON están en `public/data/`
- Abrir DevTools (F12) y revisar la consola
- Verificar que no hay errores de CORS

### La navegación no funciona
- Verificar que estás usando los links con `window.router.navigate()`
- No usar `<a href>` sin `event.preventDefault()`

---

## 📚 Documentación Adicional

- **[README.md](README.md)** - Información general del proyecto
- **[HISTORIAS_DASHBOARD.md](HISTORIAS_DASHBOARD.md)** - 30 historias de usuario
- **[dashboard.md](dashboard.md)** - Guía técnica completa
- **[MATRIZ_TRAZABILIDAD.md](MATRIZ_TRAZABILIDAD.md)** - Mapeo HU → Código
- **[CLAUDE.md](CLAUDE.md)** - Guía para Claude Code

---

## ✅ Checklist de Verificación

Después de `npm run dev`, verifica:

- [ ] La página principal carga en `http://localhost:3000`
- [ ] Los 3 cards (Empresas, Sucursales, Promociones) son clicables
- [ ] `/empresas` muestra 4 empresas
- [ ] `/sucursales` muestra 5 sucursales
- [ ] `/promociones` muestra 11 promociones
- [ ] Filtro por Empresa carga las sucursales dinámicamente
- [ ] El botón "Ver Solo Vigentes" filtra correctamente
- [ ] Los badges de estado son correctos (verde/rojo/azul)
- [ ] Las notificaciones toast aparecen

---

## 🎓 Proyecto Educativo

Este dashboard fue desarrollado con fines educativos para demostrar:

✅ TypeScript con tipado estricto
✅ Vanilla TypeScript sin frameworks
✅ Arquitectura Service Layer
✅ Consumo de APIs (simuladas con JSON)
✅ Tailwind CSS para estilos
✅ Vite como build tool
✅ Routing SPA básico
✅ Componentes reutilizables
✅ Filtros dinámicos avanzados

---

**¡Listo para empezar! 🚀**

```bash
npm install && npm run dev
```
