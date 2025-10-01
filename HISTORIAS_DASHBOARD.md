# Historias de Usuario - Dashboard de Gestión de Restaurante

**Proyecto:** Dashboard Administrativo Educativo - Sistema de Gestión de Restaurante
**Versión:** 1.0
**Fecha:** Octubre 2025
**Documento:** Especificación de Historias de Usuario para Dashboard Frontend

---

## Tabla de Contenidos

1. [Introducción](#introducción)
2. [Roles del Sistema](#roles-del-sistema)
3. [Historias de Usuario por Módulo](#historias-de-usuario-por-módulo)
   - [Módulo de Autenticación](#módulo-de-autenticación)
   - [Módulo de Gestión de Empresas](#módulo-de-gestión-de-empresas)
   - [Módulo de Gestión de Sucursales](#módulo-de-gestión-de-sucursales)
   - [Módulo de Gestión de Promociones](#módulo-de-gestión-de-promociones)
   - [Módulo de Gestión de Artículos](#módulo-de-gestión-de-artículos)
   - [Módulo de Gestión de Clientes](#módulo-de-gestión-de-clientes)
   - [Módulo de Categorías](#módulo-de-categorías)
   - [Módulo de Dashboard y Reportes](#módulo-de-dashboard-y-reportes)
4. [Matriz de Trazabilidad](#matriz-de-trazabilidad)
5. [Resumen y Estimaciones](#resumen-y-estimaciones)

---

## Introducción

Este documento detalla las historias de usuario para el **Dashboard Administrativo Educativo** del sistema de gestión de restaurante. El sistema implementa una arquitectura frontend moderna utilizando **HTML5, CSS3, Tailwind CSS, TypeScript y Vite**, consumiendo una API REST backend en Spring Boot.

### Objetivos del Sistema

- Proporcionar un dashboard administrativo completo y educativo
- Gestionar la jerarquía **Empresa → Sucursal → Promoción**
- Implementar operaciones CRUD completas para todas las entidades
- Validación en tiempo real de promociones vigentes
- Filtros dinámicos e inteligentes
- Interfaz responsive y moderna
- Código comprensible sin frameworks complejos (React, Angular, Vue)

### Stack Tecnológico

**Frontend:**
- HTML5, CSS3, Tailwind CSS
- TypeScript con tipado estático completo
- Vite como build tool
- Axios para peticiones HTTP
- Day.js para manejo de fechas

**Backend API:**
- Spring Boot (Java)
- Base URL: `http://localhost:8080/api/v1`
- Swagger UI disponible en `/swagger-ui.html`
- H2 Console en `/h2-console`

---

## Roles del Sistema

| Rol | Descripción | Permisos Principales |
|-----|-------------|---------------------|
| **Administrador** | Gestor principal del sistema | CRUD completo de empresas, sucursales, promociones, artículos, clientes y categorías |
| **Gerente de Empresa** | Gestor de una empresa específica | Gestión de sucursales propias, promociones, artículos y reportes de su empresa |
| **Empleado de Sucursal** | Operador de sucursal | Consulta de promociones, gestión de artículos disponibles, atención de clientes |
| **Usuario Público** | Cliente final | Visualización de promociones vigentes, consulta de menú y horarios |

---

## Historias de Usuario por Módulo

### Módulo de Autenticación

#### HU-001: Inicio de Sesión
**Como** usuario registrado (administrador, gerente o empleado)
**Quiero** iniciar sesión con mis credenciales
**Para** acceder al dashboard según mi rol

**Criterios de Aceptación:**
- Login con email y contraseña
- Generación de token JWT almacenado en localStorage
- Redirección automática según rol:
  - Administrador → Dashboard principal con todas las métricas
  - Gerente → Dashboard de su empresa
  - Empleado → Vista de sucursal asignada
- Validación de campos en tiempo real
- Mensaje de error claro en credenciales inválidas
- Opción "Recordar sesión"
- Logout con limpieza de token y redirección a login

**Prioridad:** Alta
**Estimación:** 5 puntos
**Endpoints relacionados:**
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `POST /api/v1/auth/refresh-token`

**Componentes Frontend:**
- `src/pages/auth/login.ts`
- `src/services/auth.service.ts`
- `src/utils/auth-helpers.ts`

---

#### HU-002: Interceptor de Autenticación
**Como** desarrollador
**Quiero** que el sistema maneje automáticamente la autenticación en todas las peticiones
**Para** asegurar la comunicación con la API

**Criterios de Aceptación:**
- Interceptor de Axios agrega automáticamente el token JWT en header `Authorization: Bearer {token}`
- Si una petición retorna 401 (Unauthorized), redirigir automáticamente a login
- Limpiar localStorage al detectar sesión expirada
- Logging de todas las peticiones HTTP en consola para debugging
- Manejo centralizado de errores de red

**Prioridad:** Alta
**Estimación:** 3 puntos
**Implementación:**
- `src/services/api-client.ts` (líneas 332-363)

---

### Módulo de Gestión de Empresas

#### HU-003: Listar Empresas
**Como** administrador
**Quiero** ver una lista de todas las empresas registradas
**Para** gestionar el sistema de manera centralizada

**Criterios de Aceptación:**
- Tabla con columnas: ID, Nombre, Razón Social, CUIL, Cantidad de Sucursales
- Paginación de resultados (20 elementos por página)
- Búsqueda por nombre o razón social en tiempo real
- Filtro por estado (activo/eliminado)
- Ordenamiento por columnas (nombre, fecha de creación)
- Indicador visual de empresas con sucursales activas
- Botones de acción: Ver, Editar, Eliminar
- Loading state mientras carga los datos

**Prioridad:** Alta
**Estimación:** 5 puntos
**Endpoints relacionados:**
- `GET /api/v1/empresas`
- `GET /api/v1/empresas/buscar-por-nombre?nombre={nombre}`
- `GET /api/v1/empresas/buscar-por-razon-social?razonSocial={text}`

**Componentes Frontend:**
- `src/pages/empresas/empresas-list.ts`
- `src/components/tables/data-table.ts`

---

#### HU-004: Crear Empresa
**Como** administrador
**Quiero** registrar una nueva empresa en el sistema
**Para** expandir la red de negocios gestionados

**Criterios de Aceptación:**
- Formulario con campos:
  - Nombre (requerido, 3-100 caracteres)
  - Razón Social (requerido, 3-100 caracteres)
  - CUIL (requerido, 11 dígitos numéricos, validación de formato)
- Validación en tiempo real de cada campo
- Validación de CUIL único (no puede duplicarse)
- Feedback visual de campos válidos/inválidos
- Botón "Guardar" deshabilitado hasta que formulario sea válido
- Confirmación visual de creación exitosa
- Redirección a detalle de empresa creada

**Prioridad:** Alta
**Estimación:** 5 puntos
**Endpoints relacionados:**
- `POST /api/v1/empresas`

**Validaciones TypeScript:**
```typescript
interface CreateEmpresaRequest {
  nombre: string;        // min: 3, max: 100
  razonSocial: string;   // min: 3, max: 100
  cuil: number;          // exactly 11 digits
}
```

**Componentes Frontend:**
- `src/pages/empresas/empresa-create.ts`
- `src/components/forms/empresa-form.ts`

---

#### HU-005: Editar Empresa
**Como** administrador
**Quiero** modificar los datos de una empresa existente
**Para** mantener la información actualizada

**Criterios de Aceptación:**
- Formulario precargado con datos actuales de la empresa
- Mismas validaciones que creación
- Verificación de cambios antes de guardar
- Confirmación al usuario si hay cambios sin guardar
- Opción de cancelar cambios y volver
- Actualización inmediata en lista de empresas
- Historial de cambios (auditoría básica)

**Prioridad:** Media
**Estimación:** 4 puntos
**Endpoints relacionados:**
- `GET /api/v1/empresas/{id}`
- `PUT /api/v1/empresas/{id}`

---

#### HU-006: Eliminar Empresa (Soft Delete)
**Como** administrador
**Quiero** desactivar una empresa
**Para** mantener histórico sin perder datos relacionados

**Criterios de Aceptación:**
- Confirmación mediante modal antes de eliminar
- Mensaje de advertencia si tiene sucursales activas
- Soft delete (campo `eliminado: true`, no eliminación física)
- Empresa eliminada no aparece en listados por defecto
- Opción de ver empresas eliminadas con filtro
- Opción de restaurar empresa eliminada
- Registro de quién y cuándo eliminó

**Prioridad:** Media
**Estimación:** 3 puntos
**Endpoints relacionados:**
- `DELETE /api/v1/empresas/{id}`

---

#### HU-007: Ver Detalle de Empresa
**Como** administrador o gerente
**Quiero** ver información completa de una empresa
**Para** consultar sus sucursales y estadísticas

**Criterios de Aceptación:**
- Vista con información completa:
  - Datos básicos (nombre, razón social, CUIL)
  - Lista de sucursales con estado (abierta/cerrada)
  - Total de promociones activas por sucursal
  - Estadísticas: total sucursales, total promociones vigentes
- Navegación rápida a sucursales desde el detalle
- Gráfico de promociones por sucursal
- Botón de editar empresa
- Breadcrumb de navegación

**Prioridad:** Media
**Estimación:** 6 puntos
**Endpoints relacionados:**
- `GET /api/v1/empresas/{id}`
- `GET /api/v1/sucursales/buscar-por-empresa?empresaId={id}`

**Componentes Frontend:**
- `src/pages/empresas/empresa-detail.ts`

---

### Módulo de Gestión de Sucursales

#### HU-008: Listar Sucursales
**Como** administrador o gerente
**Quiero** ver todas las sucursales del sistema o de mi empresa
**Para** gestionar las ubicaciones físicas

**Criterios de Aceptación:**
- Tabla con columnas: Nombre, Empresa, Dirección, Horarios, Estado (Abierta/Cerrada), Cantidad de Promociones
- Filtros:
  - Por empresa (selector dinámico)
  - Por estado (abiertas/cerradas)
  - Por provincia/localidad
- Búsqueda por nombre de sucursal
- Badge visual indicando si está abierta en tiempo real (cálculo basado en hora actual)
- Indicador de cantidad de promociones activas
- Click en sucursal para ver detalle

**Prioridad:** Alta
**Estimación:** 6 puntos
**Endpoints relacionados:**
- `GET /api/v1/sucursales`
- `GET /api/v1/sucursales/abiertas`
- `GET /api/v1/sucursales/buscar-por-nombre?nombre={nombre}`
- `GET /api/v1/sucursales/buscar-por-empresa?empresaId={id}`

**Cálculo de Estado (Tiempo Real):**
```typescript
const ahora = new Date();
const horaActual = ahora.getHours() + ':' + ahora.getMinutes();
const abierta = horaActual >= sucursal.horarioApertura &&
                horaActual <= sucursal.horarioCierre;
```

**Componentes Frontend:**
- `src/pages/sucursales/sucursales-list.ts`

---

#### HU-009: Ver Detalle de Sucursal
**Como** usuario autenticado
**Quiero** ver información completa de una sucursal
**Para** conocer horarios, ubicación y promociones

**Criterios de Aceptación:**
- Vista con información completa:
  - Nombre y empresa a la que pertenece
  - Domicilio completo (calle, número, CP, localidad, provincia, país)
  - Horarios de apertura y cierre
  - Estado actual (abierta/cerrada) en tiempo real
  - Lista de promociones vigentes de la sucursal
  - Cantidad de categorías disponibles
- Mapa con ubicación (opcional, usando API de mapas)
- Botón para ver todas las promociones de la sucursal
- Indicador visual si está abierta en este momento
- Link a la empresa matriz

**Prioridad:** Media
**Estimación:** 5 puntos
**Endpoints relacionados:**
- `GET /api/v1/sucursales/{id}`
- `GET /api/v1/promociones/buscar-por-sucursal?sucursalId={id}`

**Componentes Frontend:**
- `src/pages/sucursales/sucursal-detail.ts`

---

#### HU-010: Filtrar Sucursales por Empresa
**Como** gerente de empresa
**Quiero** ver solo las sucursales de mi empresa
**Para** enfocarme en mi negocio

**Criterios de Aceptación:**
- Selector de empresa en la parte superior
- Al seleccionar empresa, lista se filtra automáticamente
- Muestra contador de sucursales filtradas
- Opción de "Limpiar filtro" para ver todas (solo admin)
- Filtrado rápido sin recargar página
- Persistencia de filtro en navegación

**Prioridad:** Alta
**Estimación:** 3 puntos
**Endpoints relacionados:**
- `GET /api/v1/sucursales/buscar-por-empresa?empresaId={id}`

---

### Módulo de Gestión de Promociones (⭐ MÓDULO PRINCIPAL)

#### HU-011: Listar Promociones con Filtros Avanzados
**Como** administrador o gerente
**Quiero** ver todas las promociones con múltiples filtros
**Para** gestionar eficientemente las ofertas del negocio

**Criterios de Aceptación:**
- Tabla con columnas:
  - Nombre, Descripción, Empresa/Sucursal
  - Vigencia (fecha desde - fecha hasta)
  - Horario (hora desde - hora hasta)
  - Precios (descuento y promocional)
  - Estado (Vigente/Vencida/Futura) - badge con color
  - Tipo (PROMOCION1, HAPPYHOUR, DESCUENTO)
  - Acciones (Ver, Editar, Eliminar)

- **Filtros Dinámicos:**
  - Por **Empresa** (al seleccionar, carga sus sucursales)
  - Por **Sucursal** (solo si hay empresa seleccionada)
  - Por **Estado** (todas/vigentes/vencidas/futuras)
  - Por **Tipo** (todos/PROMOCION1/HAPPYHOUR/DESCUENTO)

- Botón "Ver Solo Vigentes" (acceso rápido)
- Botón "Limpiar Filtros"
- Cálculo de estado en tiempo real (fecha y hora actual)
- Loading state durante filtrado
- Empty state si no hay resultados
- Paginación de resultados

**Prioridad:** Alta
**Estimación:** 8 puntos
**Endpoints relacionados:**
- `GET /api/v1/promociones`
- `GET /api/v1/promociones/vigentes`
- `GET /api/v1/promociones/buscar-por-sucursal?sucursalId={id}`
- `GET /api/v1/promociones/buscar-por-tipo?tipo={tipo}`

**Lógica de Filtrado en Frontend:**
```typescript
// Filtro por empresa: obtiene todas las sucursales y luego sus promociones
async getByEmpresa(empresaId: number): Promise<PromocionDto[]> {
  const sucursales = await sucursalesService.getByEmpresa(empresaId);
  const promociones = [];
  for (const sucursal of sucursales) {
    const promocionesSucursal = await this.getBySucursal(sucursal.id);
    promociones.push(...promocionesSucursal);
  }
  return promociones;
}
```

**Componentes Frontend:**
- `src/pages/promociones/promociones-list.ts` (líneas 1393-1777)

---

#### HU-012: Crear Promoción con Asignación Dinámica
**Como** administrador o gerente
**Quiero** crear una nueva promoción asignándola a una sucursal específica
**Para** ofrecer ofertas personalizadas por ubicación

**Criterios de Aceptación:**

**Sección 1: Información Básica**
- Nombre de la promoción (requerido, 3-100 caracteres)
- Tipo de promoción (selector: PROMOCION1, HAPPYHOUR, DESCUENTO)
- Descripción/denominación (opcional, hasta 500 caracteres)

**Sección 2: Asignación (⭐ FUNCIONALIDAD CLAVE)**
- Selector de **Empresa** (requerido)
- Al seleccionar empresa, cargar dinámicamente selector de **Sucursal**
- Sucursales filtradas por empresa seleccionada
- Si cambia empresa, resetear selector de sucursal
- Validación: no permitir submit sin sucursal seleccionada

**Sección 3: Vigencia**
- Fecha desde (requerido, formato YYYY-MM-DD)
- Fecha hasta (requerido, formato YYYY-MM-DD)
- Hora desde (opcional, formato HH:mm)
- Hora hasta (opcional, formato HH:mm)
- Validación: fecha desde ≤ fecha hasta
- Validación en tiempo real con feedback visual

**Sección 4: Precios**
- Precio de descuento (requerido, número decimal ≥ 0)
- Precio promocional (requerido, número decimal > 0)
- Cálculo automático de ahorro (descuento)

**Sección 5: Artículos (opcional)**
- Selector múltiple de artículos incluidos en la promoción
- Previsualización de artículos seleccionados
- Búsqueda de artículos por nombre

**Validaciones Generales:**
- Todos los campos requeridos completos
- Fechas coherentes
- Precios válidos
- Sucursal asignada
- Botón "Guardar" deshabilitado hasta validación completa

**Confirmación:**
- Mensaje de éxito con nombre de promoción
- Redirección a lista de promociones
- Opción de crear otra promoción

**Prioridad:** Alta
**Estimación:** 8 puntos
**Endpoints relacionados:**
- `POST /api/v1/promociones`
- `GET /api/v1/empresas`
- `GET /api/v1/sucursales/buscar-por-empresa?empresaId={id}`
- `GET /api/v1/articulos` (para selector de artículos)

**Tipo TypeScript:**
```typescript
interface CreatePromocionRequest {
  nombre: string;
  denominacion: string;
  fechaDesde: string;        // "YYYY-MM-DD"
  fechaHasta: string;        // "YYYY-MM-DD"
  horaDesde: string;         // "HH:mm"
  horaHasta: string;         // "HH:mm"
  precioDescuento: number;
  precioPromocional: number;
  tipoPromocion: 'PROMOCION1' | 'HAPPYHOUR' | 'DESCUENTO';
  sucursalId: number;        // ⭐ CLAVE
  articuloIds?: number[];
  imagenIds?: number[];
}
```

**Componentes Frontend:**
- `src/pages/promociones/promocion-create.ts`
- `src/components/forms/promocion-form.ts` (líneas 977-1259)

---

#### HU-013: Editar Promoción Existente
**Como** administrador o gerente
**Quiero** modificar una promoción existente
**Para** actualizar ofertas según necesidades del negocio

**Criterios de Aceptación:**
- Formulario idéntico a creación pero precargado con datos actuales
- Título del formulario cambia a "Editar Promoción: {nombre}"
- Empresa y sucursal precargadas (empresa deshabilitada, sucursal editable)
- Permitir cambiar sucursal dentro de la misma empresa
- No permitir cambiar empresa (requeriría nueva promoción)
- Validaciones iguales a creación
- Detección de cambios (botón "Guardar" solo activo si hay cambios)
- Confirmación si sale sin guardar cambios
- Actualización en tiempo real en lista

**Prioridad:** Alta
**Estimación:** 5 puntos
**Endpoints relacionados:**
- `GET /api/v1/promociones/{id}`
- `PUT /api/v1/promociones/{id}`

**Método del componente:**
```typescript
async loadForEdit(promocionId: number): Promise<void> {
  const promocion = await promocionesService.getById(promocionId);
  this.isEditing = true;
  this.editingId = promocionId;
  // Prellenar formulario con datos existentes
}
```

---

#### HU-014: Eliminar Promoción
**Como** administrador
**Quiero** eliminar una promoción
**Para** mantener solo ofertas activas y relevantes

**Criterios de Aceptación:**
- Botón "Eliminar" en tabla de promociones
- Confirmación mediante modal con advertencia
- Mostrar información de la promoción a eliminar
- Soft delete (campo `eliminado: true`)
- Promoción eliminada no aparece en listados
- Registro de auditoría (quién y cuándo eliminó)
- No permite eliminar si tiene pedidos asociados activos
- Mensaje de confirmación tras eliminación exitosa
- Actualización automática de lista

**Prioridad:** Media
**Estimación:** 3 puntos
**Endpoints relacionados:**
- `DELETE /api/v1/promociones/{id}`

---

#### HU-015: Ver Detalle de Promoción
**Como** usuario autenticado
**Quiero** ver información completa de una promoción
**Para** conocer todos sus detalles y condiciones

**Criterios de Aceptación:**
- Vista detallada con:
  - Nombre y descripción completa
  - Empresa y sucursal asignada
  - Vigencia completa (fechas y horarios)
  - Precios (descuento y final)
  - Tipo de promoción
  - Estado actual (vigente/vencida/futura) con badge
  - Lista de artículos incluidos (si aplica)
  - Imágenes promocionales (si aplica)
- Indicador visual si está vigente en este momento
- Contador de días/horas restantes si está vigente
- Botón "Editar" (solo admin/gerente)
- Botón "Ver Sucursal"
- Breadcrumb de navegación

**Prioridad:** Media
**Estimación:** 5 puntos
**Endpoints relacionados:**
- `GET /api/v1/promociones/{id}`

**Componentes Frontend:**
- `src/pages/promociones/promocion-detail.ts`

---

#### HU-016: Calcular Estado de Promoción en Tiempo Real
**Como** sistema
**Quiero** calcular automáticamente si una promoción está vigente
**Para** mostrar información actualizada a los usuarios

**Criterios de Aceptación:**
- Cálculo basado en fecha y hora actual del navegador
- Estados posibles:
  - **Vigente** (verde): fecha actual entre fechaDesde y fechaHasta, y hora actual entre horaDesde y horaHasta (si aplica)
  - **Futura** (azul): fecha actual menor a fechaDesde
  - **Vencida** (rojo): fecha actual mayor a fechaHasta
- Badge visual con color según estado
- Actualización automática cada minuto (opcional)
- Campo `vigente: boolean` en DTO del backend

**Prioridad:** Alta
**Estimación:** 3 puntos
**Endpoints relacionados:**
- `GET /api/v1/promociones/vigentes`

**Lógica Frontend:**
```typescript
getEstadoBadge(promocion: PromocionDto): string {
  const ahora = new Date();
  const desde = new Date(promocion.fechaDesde);
  const hasta = new Date(promocion.fechaHasta);

  if (ahora >= desde && ahora <= hasta) {
    return '<span class="badge-green">Vigente</span>';
  } else if (ahora < desde) {
    return '<span class="badge-blue">Futura</span>';
  } else {
    return '<span class="badge-red">Vencida</span>';
  }
}
```

---

#### HU-017: Buscar Promociones por Nombre
**Como** usuario autenticado
**Quiero** buscar promociones por nombre
**Para** encontrar rápidamente una oferta específica

**Criterios de Aceptación:**
- Campo de búsqueda en parte superior de lista
- Búsqueda parcial (substring)
- Búsqueda case-insensitive
- Búsqueda en tiempo real (debounce de 300ms)
- Muestra contador de resultados
- Compatible con filtros existentes
- Resetear búsqueda con botón "X"

**Prioridad:** Media
**Estimación:** 3 puntos
**Endpoints relacionados:**
- `GET /api/v1/promociones/buscar-por-nombre?nombre={nombre}`

---

### Módulo de Gestión de Artículos

#### HU-018: Listar Artículos
**Como** administrador o empleado
**Quiero** ver todos los artículos/productos disponibles
**Para** gestionar el menú del restaurante

**Criterios de Aceptación:**
- Tabla con columnas: Nombre, Precio de Venta, Categoría, Stock, Estado
- Filtros:
  - Por categoría
  - Por rango de precio
  - Por disponibilidad (en stock/sin stock)
- Búsqueda por nombre
- Ordenamiento por precio, nombre, categoría
- Paginación
- Botones: Ver, Editar, Eliminar

**Prioridad:** Alta
**Estimación:** 5 puntos
**Endpoints relacionados:**
- `GET /api/v1/articulos`
- `GET /api/v1/articulos/buscar-por-nombre?nombre={nombre}`

**Componentes Frontend:**
- `src/pages/articulos/articulos-list.ts`

---

#### HU-019: Crear Artículo
**Como** administrador
**Quiero** agregar un nuevo artículo al catálogo
**Para** ampliar la oferta del restaurante

**Criterios de Aceptación:**
- Formulario con campos:
  - Nombre (requerido)
  - Descripción (opcional)
  - Precio de venta (requerido, decimal > 0)
  - Precio de compra/costo (opcional)
  - Categoría (selector, requerido)
  - Stock inicial (número entero ≥ 0)
  - Imagen (upload opcional)
  - Unidad de medida (selector: unidad, kg, litro, etc.)
- Validación de campos
- Preview de imagen cargada
- Cálculo automático de margen de ganancia

**Prioridad:** Alta
**Estimación:** 6 puntos
**Endpoints relacionados:**
- `POST /api/v1/articulos`
- `GET /api/v1/categorias` (para selector)

---

#### HU-020: Editar Artículo
**Como** administrador
**Quiero** modificar un artículo existente
**Para** actualizar precios, stock o información

**Criterios de Aceptación:**
- Formulario precargado con datos actuales
- Mismas validaciones que creación
- Historial de cambios de precio
- Alerta si hay promociones activas asociadas
- Actualización inmediata en promociones

**Prioridad:** Media
**Estimación:** 4 puntos
**Endpoints relacionados:**
- `GET /api/v1/articulos/{id}`
- `PUT /api/v1/articulos/{id}`

---

### Módulo de Gestión de Clientes

#### HU-021: Listar Clientes
**Como** administrador
**Quiero** ver todos los clientes registrados
**Para** gestionar la base de datos de clientes

**Criterios de Aceptación:**
- Tabla con: Nombre, Email, Teléfono, Fecha de Registro, Total de Pedidos
- Filtros por fecha de registro
- Búsqueda por nombre, email o teléfono
- Indicador de clientes frecuentes (más de X pedidos)
- Botones: Ver Historial, Editar, Eliminar

**Prioridad:** Media
**Estimación:** 5 puntos
**Endpoints relacionados:**
- `GET /api/v1/clientes`

---

#### HU-022: Crear Cliente
**Como** administrador o empleado
**Quiero** registrar un nuevo cliente
**Para** llevar control de la clientela

**Criterios de Aceptación:**
- Formulario con: Nombre, Email, Teléfono, Dirección
- Validación de email único
- Validación de formato de teléfono
- Campos de notas internas (opcional)

**Prioridad:** Media
**Estimación:** 4 puntos
**Endpoints relacionados:**
- `POST /api/v1/clientes`

---

### Módulo de Categorías

#### HU-023: Gestionar Categorías
**Como** administrador
**Quiero** crear y organizar categorías de productos
**Para** estructurar el menú del restaurante

**Criterios de Aceptación:**
- Lista simple de categorías con contador de artículos
- CRUD completo (crear, editar, eliminar)
- Validación de nombre único
- No permitir eliminar si tiene artículos asociados
- Ordenamiento manual (drag & drop)

**Prioridad:** Media
**Estimación:** 5 puntos
**Endpoints relacionados:**
- `GET /api/v1/categorias`
- `POST /api/v1/categorias`
- `PUT /api/v1/categorias/{id}`
- `DELETE /api/v1/categorias/{id}`

---

### Módulo de Dashboard y Reportes

#### HU-024: Dashboard Principal
**Como** administrador
**Quiero** ver un resumen ejecutivo del sistema
**Para** tener visibilidad de métricas clave

**Criterios de Aceptación:**
- Cards con métricas principales:
  - Total de empresas activas
  - Total de sucursales
  - Total de promociones vigentes
  - Total de artículos en catálogo
  - Total de clientes registrados
- Gráfico de promociones por empresa (pie chart)
- Gráfico de promociones por tipo (bar chart)
- Lista de próximas promociones a vencer
- Lista de sucursales cerradas hoy
- Accesos rápidos a módulos principales
- Filtro por rango de fechas para métricas

**Prioridad:** Alta
**Estimación:** 8 puntos
**Componentes Frontend:**
- `src/pages/dashboard.ts`
- Uso de Chart.js para gráficos

---

#### HU-025: Reporte de Promociones
**Como** gerente
**Quiero** generar un reporte de promociones
**Para** analizar el desempeño de las ofertas

**Criterios de Aceptación:**
- Filtros: rango de fechas, empresa, sucursal, tipo
- Exportación a PDF y Excel
- Métricas incluidas:
  - Total de promociones creadas
  - Promociones vigentes vs vencidas
  - Promociones por tipo
  - Promociones por sucursal
- Gráficos visuales
- Botón de imprimir

**Prioridad:** Baja
**Estimación:** 6 puntos

---

### Módulo de UI/UX

#### HU-026: Componentes de Loading State
**Como** usuario
**Quiero** ver indicadores visuales cuando el sistema está procesando
**Para** saber que mi acción está siendo ejecutada

**Criterios de Aceptación:**
- Spinner animado durante carga de datos
- Skeleton loaders en tablas
- Botones con estado "loading" (deshabilitados con spinner)
- Overlay en formularios durante submit
- Mensaje descriptivo de la acción en curso

**Prioridad:** Alta
**Estimación:** 4 puntos
**Componentes Frontend:**
- `src/components/ui/loading.ts`

---

#### HU-027: Sistema de Notificaciones
**Como** usuario
**Quiero** recibir feedback visual de mis acciones
**Para** saber si fueron exitosas o fallaron

**Criterios de Aceptación:**
- Toast notifications en esquina superior derecha
- Tipos: success (verde), error (rojo), warning (amarillo), info (azul)
- Auto-dismissible después de 5 segundos
- Opción de cerrar manualmente
- Apilamiento de múltiples notificaciones
- Animaciones suaves de entrada/salida

**Prioridad:** Alta
**Estimación:** 4 puntos
**Componentes Frontend:**
- `src/components/ui/notification.ts`

---

#### HU-028: Componente Modal Reutilizable
**Como** desarrollador
**Quiero** un componente modal consistente
**Para** mostrar formularios y confirmaciones

**Criterios de Aceptación:**
- Tamaños: pequeño, mediano, grande, full-screen
- Overlay semi-transparente
- Cierre con ESC, click fuera, o botón X
- Animaciones de apertura/cierre
- Scroll interno si contenido es largo
- Bloqueo de scroll del body cuando está abierto

**Prioridad:** Media
**Estimación:** 3 puntos
**Componentes Frontend:**
- `src/components/ui/modal.ts`

---

#### HU-029: Diseño Responsive
**Como** usuario en dispositivo móvil
**Quiero** que el dashboard sea totalmente usable
**Para** acceder desde cualquier dispositivo

**Criterios de Aceptación:**
- Breakpoints: mobile (<640px), tablet (640-1024px), desktop (>1024px)
- Menú hamburguesa en móvil
- Tablas con scroll horizontal en móvil
- Formularios con campos apilados en móvil
- Filtros en acordeón en móvil
- Botones de tamaño táctil (mínimo 44px)
- Testeo en Chrome DevTools (responsive mode)

**Prioridad:** Alta
**Estimación:** 6 puntos
**Implementación:** Tailwind CSS utility classes

---

#### HU-030: Sistema de Breadcrumbs
**Como** usuario
**Quiero** ver mi ubicación actual en el sistema
**Para** navegar fácilmente entre secciones

**Criterios de Aceptación:**
- Breadcrumb visible en todas las páginas (excepto login)
- Links clickeables a niveles superiores
- Página actual no es link (solo texto)
- Formato: Inicio > Empresas > TechFood > Sucursal Centro
- Responsive (colapsa en móvil)

**Prioridad:** Baja
**Estimación:** 2 puntos

---

## Matriz de Trazabilidad

### Módulos del Dashboard vs Historias de Usuario

| Módulo | Historias de Usuario | Prioridad Alta | Prioridad Media | Prioridad Baja |
|--------|---------------------|----------------|-----------------|----------------|
| **Autenticación** | HU-001, HU-002 | 2 | 0 | 0 |
| **Empresas** | HU-003 a HU-007 | 3 | 2 | 0 |
| **Sucursales** | HU-008 a HU-010 | 2 | 1 | 0 |
| **Promociones** | HU-011 a HU-017 | 5 | 2 | 0 |
| **Artículos** | HU-018 a HU-020 | 2 | 1 | 0 |
| **Clientes** | HU-021, HU-022 | 0 | 2 | 0 |
| **Categorías** | HU-023 | 0 | 1 | 0 |
| **Dashboard** | HU-024, HU-025 | 1 | 0 | 1 |
| **UI/UX** | HU-026 a HU-030 | 3 | 1 | 1 |
| **TOTAL** | **30 historias** | **18** | **10** | **2** |

---

### Endpoints Backend vs Historias de Usuario

| Endpoint | Método | Historias Relacionadas |
|----------|--------|------------------------|
| `/api/v1/auth/login` | POST | HU-001 |
| `/api/v1/empresas` | GET, POST | HU-003, HU-004 |
| `/api/v1/empresas/{id}` | GET, PUT, DELETE | HU-005, HU-006, HU-007 |
| `/api/v1/sucursales` | GET | HU-008 |
| `/api/v1/sucursales/{id}` | GET | HU-009 |
| `/api/v1/sucursales/buscar-por-empresa` | GET | HU-008, HU-010 |
| `/api/v1/promociones` | GET, POST | HU-011, HU-012 |
| `/api/v1/promociones/{id}` | GET, PUT, DELETE | HU-013, HU-014, HU-015 |
| `/api/v1/promociones/vigentes` | GET | HU-011, HU-016 |
| `/api/v1/articulos` | GET, POST | HU-018, HU-019 |
| `/api/v1/articulos/{id}` | GET, PUT | HU-020 |
| `/api/v1/clientes` | GET, POST | HU-021, HU-022 |
| `/api/v1/categorias` | GET, POST, PUT, DELETE | HU-023 |

---

## Resumen y Estimaciones

### Totales por Prioridad

| Prioridad | Cantidad | Story Points | Porcentaje |
|-----------|----------|--------------|------------|
| **Alta** | 18 | 89 | 60% |
| **Media** | 10 | 42 | 33% |
| **Baja** | 2 | 9 | 7% |
| **TOTAL** | **30** | **140** | **100%** |

---

### Distribución por Módulo

| Módulo | Story Points | Porcentaje | Complejidad |
|--------|--------------|------------|-------------|
| **Promociones** ⭐ | 35 | 25% | Alta |
| **Empresas** | 23 | 16% | Media |
| **UI/UX** | 19 | 14% | Media |
| **Sucursales** | 14 | 10% | Media |
| **Dashboard** | 14 | 10% | Media |
| **Artículos** | 15 | 11% | Media |
| **Autenticación** | 8 | 6% | Alta |
| **Clientes** | 9 | 6% | Baja |
| **Categorías** | 5 | 4% | Baja |

---

### Plan de Sprints Sugerido

#### **Sprint 1: Fundamentos (34 pts) - 2 semanas**
- HU-001: Inicio de sesión (5 pts)
- HU-002: Interceptor de autenticación (3 pts)
- HU-026: Loading states (4 pts)
- HU-027: Sistema de notificaciones (4 pts)
- HU-003: Listar empresas (5 pts)
- HU-004: Crear empresa (5 pts)
- HU-005: Editar empresa (4 pts)
- HU-029: Diseño responsive (6 pts)

**Objetivo:** Base sólida con autenticación, componentes UI y módulo de empresas funcional.

---

#### **Sprint 2: Sucursales y Categorías (27 pts) - 2 semanas**
- HU-008: Listar sucursales (6 pts)
- HU-009: Ver detalle de sucursal (5 pts)
- HU-010: Filtrar por empresa (3 pts)
- HU-023: Gestionar categorías (5 pts)
- HU-006: Eliminar empresa (3 pts)
- HU-007: Ver detalle de empresa (6 pts)

**Objetivo:** Completar jerarquía Empresa → Sucursal, gestión de categorías.

---

#### **Sprint 3: Promociones Core (35 pts) - 3 semanas**
- HU-011: Listar promociones con filtros (8 pts)
- HU-012: Crear promoción (8 pts)
- HU-013: Editar promoción (5 pts)
- HU-014: Eliminar promoción (3 pts)
- HU-015: Ver detalle promoción (5 pts)
- HU-016: Estado en tiempo real (3 pts)
- HU-017: Buscar por nombre (3 pts)

**Objetivo:** Módulo de promociones completo y funcional (funcionalidad principal).

---

#### **Sprint 4: Artículos y Clientes (32 pts) - 2 semanas**
- HU-018: Listar artículos (5 pts)
- HU-019: Crear artículo (6 pts)
- HU-020: Editar artículo (4 pts)
- HU-021: Listar clientes (5 pts)
- HU-022: Crear cliente (4 pts)
- HU-024: Dashboard principal (8 pts)

**Objetivo:** Catálogo de artículos, clientes y dashboard principal.

---

#### **Sprint 5: Pulido y Reportes (12 pts) - 1 semana**
- HU-025: Reporte de promociones (6 pts)
- HU-028: Modal reutilizable (3 pts)
- HU-030: Breadcrumbs (2 pts)
- Correcciones de bugs
- Testing integral
- Optimizaciones de performance

**Objetivo:** Finalización, reportes y optimización general.

---

## Consideraciones Técnicas

### Stack Frontend Requerido

**Dependencias principales:**
```json
{
  "dependencies": {
    "axios": "^1.6.0",
    "dayjs": "^1.11.0",
    "chart.js": "^4.4.0" // Para HU-024
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "typescript": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "eslint": "^8.0.0"
  }
}
```

---

### Arquitectura de Componentes

```
src/
├── types/              # Interfaces TypeScript (HU-011, HU-012)
├── services/           # Servicios API (HU-001, HU-003, HU-011)
├── components/
│   ├── forms/          # Formularios reutilizables (HU-004, HU-012)
│   ├── tables/         # Tablas con paginación (HU-003, HU-011)
│   ├── ui/             # Componentes UI (HU-026, HU-027, HU-028)
│   └── layout/         # Header, Sidebar, Footer
├── pages/              # Páginas principales (HU-003, HU-008, HU-011)
├── utils/              # Helpers y validaciones
└── router/             # Routing básico
```

---

### Validaciones TypeScript

**Configuración estricta requerida:**
```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

---

### Performance Targets

- **Tiempo de carga inicial:** < 2 segundos
- **Tiempo de respuesta de filtros:** < 500ms
- **Size del bundle:** < 500KB (gzipped)
- **Lighthouse Score:** > 90 (Performance, Accessibility, Best Practices)

---

## Criterios de Aceptación Globales

Todas las historias de usuario deben cumplir:

1. ✅ **Código TypeScript** sin errores de compilación
2. ✅ **Responsive** en mobile, tablet y desktop
3. ✅ **Accesible** (ARIA labels, navegación por teclado)
4. ✅ **Manejo de errores** con mensajes claros
5. ✅ **Loading states** en operaciones asíncronas
6. ✅ **Validación** en frontend y backend
7. ✅ **Confirmación** en operaciones destructivas
8. ✅ **Feedback visual** inmediato de acciones

---

## Conclusión

Este documento define **30 historias de usuario** con un total estimado de **140 story points**, distribuidas en **5 sprints** para un desarrollo completo del dashboard administrativo educativo.

**Funcionalidad Principal:** El módulo de **Promociones** (HU-011 a HU-017) representa el núcleo del sistema, con la jerarquía **Empresa → Sucursal → Promoción** como funcionalidad central, incluyendo:
- Asignación dinámica de promociones a sucursales
- Filtros avanzados por empresa, sucursal, estado y tipo
- Cálculo en tiempo real de vigencia
- Validaciones completas en formularios

**Tecnología:** Frontend moderno con HTML5, CSS3, Tailwind CSS, TypeScript y Vite, consumiendo API REST en Spring Boot.

**Resultado esperado:** Dashboard completo, funcional, educativo y de alta calidad, listo para producción.

---

**Documento preparado para equipos de desarrollo frontend**
**Fecha:** Octubre 2025
**Versión:** 1.0