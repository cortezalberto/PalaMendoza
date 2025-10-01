# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an **educational dashboard** for a restaurant management system built with vanilla TypeScript (no React/Angular/Vue) to demonstrate fundamental web technologies. The project emphasizes code comprehensibility and modern TypeScript patterns.

**Core Functionality:** Hierarchical data management following the pattern **Empresa (Company) → Sucursal (Branch) → Promoción (Promotion)**.

## Development Commands

```bash
# Install dependencies
npm install

# Development server (runs on http://localhost:3000)
npm run dev

# Type checking without emitting files
npm run type-check

# Lint TypeScript files
npm run lint

# Production build (compiles TypeScript + builds with Vite)
npm run build

# Preview production build
npm run preview
```

## Architecture

### Data Layer - Mock API vs Backend
**Current State:** The application uses **MockApiService** with JSON files in `public/data/`:
- `public/data/empresas.json`
- `public/data/sucursales.json`
- `public/data/promociones.json`
- `public/data/articulos.json`
- `public/data/categorias.json`

**MockApiService** (`src/services/mock-api.ts`):
- Simulates network latency (300-500ms)
- In-memory caching to improve performance
- Console logging for debugging
- No backend required for development

**Future Backend Integration:**
- **Base URL:** `http://localhost:8080/api/v1`
- **Swagger UI:** `http://localhost:8080/swagger-ui.html`
- Replace `MockApiService` calls with `axios` calls to real API

### TypeScript Configuration
- **Strict mode enabled** - All TypeScript strict checks are active
- **Path alias:** `@/*` maps to `src/*`
- **Module resolution:** bundler mode for Vite compatibility

### Key Architectural Patterns

1. **Service Layer Pattern**
   - Each entity has its own service class (e.g., `EmpresasService`, `PromocionesService`)
   - All services use `MockApiService` for data operations
   - Singleton instances exported (e.g., `export const empresasService = new EmpresasService()`)
   - Services are located in `src/services/`

2. **Page-Based Architecture (Vanilla TypeScript)**
   - Pages are TypeScript classes that render full views (e.g., `EmpresasPage`, `PromocionesPage`)
   - Each page has a `render(container: HTMLElement)` method
   - Direct DOM manipulation using `innerHTML` and event listeners
   - Pages are located in `src/pages/`

3. **Client-Side Routing**
   - Custom router implementation in `src/router/router.ts`
   - Uses History API (`pushState`) for navigation
   - Routes map to page classes
   - Router instance exposed globally as `window.router` for onclick handlers

4. **Hierarchical Data Relationships**
   - **Critical:** When creating a `Promoción`, you must select an `Empresa` first, then dynamically load its `Sucursales`
   - **Implementation:** `PromocionForm` loads `Sucursales` via `SucursalesService.getByEmpresa(empresaId)`
   - **Filtering:** `PromocionesService.getByEmpresa()` aggregates promotions across all branches of a company

5. **Real-time State Calculation**
   - Promotion validity (`vigente`) is calculated client-side based on current date/time
   - States: `vigente` (active), `vencida` (expired), `futura` (future)
   - Badge rendering uses Tailwind CSS utility classes

## Documentation Structure

This project has three complementary documents:

1. **[HISTORIAS_DASHBOARD.md](HISTORIAS_DASHBOARD.md)** - Product requirements
   - 30 user stories with acceptance criteria
   - Story point estimates (140 total)
   - 5-sprint plan

2. **[dashboard.md](dashboard.md)** - Technical implementation guide
   - Complete TypeScript code examples
   - API endpoint documentation
   - Component implementation details

3. **[MATRIZ_TRAZABILIDAD.md](MATRIZ_TRAZABILIDAD.md)** - Traceability matrix
   - Maps user stories to implementation
   - Current completion status: **65%**
   - Core functionality (Empresa→Sucursal→Promoción): **100%**

**When implementing features:** Reference the user story in HISTORIAS_DASHBOARD.md, then consult dashboard.md for the technical approach.

## Important Implementation Notes

### Dynamic Form Fields
When working with `PromocionForm`:
- The `empresaId` selector must trigger loading of related `sucursales`
- Reset `sucursalId` selector when `empresaId` changes
- Validate that `sucursalId` is selected before form submission

### API Service Methods
Key methods for the hierarchical relationship:
- `SucursalesService.getByEmpresa(empresaId)` - Get all branches of a company
- `PromocionesService.getBySucursal(sucursalId)` - Get promotions by branch
- `PromocionesService.getByEmpresa(empresaId)` - Aggregates promotions from all company branches
- `PromocionesService.filterByEstado(promociones, estado)` - Client-side filter by state (vigente/vencidas/futuras)

**Common Service Pattern:**
```typescript
// All services follow this pattern
class EntityService {
  private readonly dataUrl = '/data/entity.json';

  async getAll(): Promise<EntityDto[]>
  async getById(id: number): Promise<EntityDto>
  async create(data: CreateEntityRequest): Promise<EntityDto>
  async update(id: number, data: CreateEntityRequest): Promise<EntityDto>
  async delete(id: number): Promise<void>
  async searchByName(nombre: string): Promise<EntityDto[]>
}
```

### TypeScript Types
All types are defined in `src/types/` directory and re-exported via `src/types/index.ts`:

**Core Types:**
- `CreateEmpresaRequest` / `EmpresaDto` - Company entities
- `CreateSucursalRequest` / `SucursalDto` - Branch entities
- `CreatePromocionRequest` / `PromocionDto` - Promotion entities (includes `vigente: boolean`)
- `CreateArticuloRequest` / `ArticuloDto` - Product entities
- `CreateCategoriaRequest` / `CategoriaDto` - Category entities
- `TipoPromocion` - Type-safe enum: `'PROMOCION1' | 'HAPPYHOUR' | 'DESCUENTO'`

**Import Pattern:**
```typescript
import { EmpresaDto, CreateEmpresaRequest, PromocionDto } from '@/types';
```

## Code Style

- **No frameworks:** Pure TypeScript + Tailwind CSS utilities
- **Class-based pages:** Each page is a TypeScript class with `render()` method
- **Async/await:** Use for all API calls, avoid `.then()` chains
- **Error handling:** Wrap API calls in try-catch blocks, log errors to console
- **TypeScript strict:** No `any` types, all parameters and returns must be typed
- **Tailwind first:** Use utility classes, avoid custom CSS unless necessary
- **Event handlers:** Use `onclick` attributes with `window.router.navigate()` for navigation

**File Organization:**
```
src/
├── types/              # TypeScript interfaces and types
├── services/           # API service classes (one per entity)
├── pages/              # Page components (empresas, sucursales, promociones)
├── components/ui/      # Reusable UI components (loading, notification)
├── utils/              # Helper functions (date-helpers.ts)
├── router/             # Routing logic
└── styles/             # Global CSS (Tailwind imports)
```

## Current State (as of latest MATRIZ_TRAZABILIDAD.md)

**Completed:**
- ✅ Empresas CRUD (HU-003 to HU-007)
- ✅ Sucursales read operations and filtering (HU-008, HU-010)
- ✅ Promociones core functionality with dynamic filters (HU-011, HU-012, HU-016)

**Partially Implemented:**
- ⚠️ Artículos, Clientes, Categorías (basic services exist)
- ⚠️ UI components (loading, notifications, modals - need completion)

**Not Implemented:**
- ❌ Authentication with JWT (HU-001, HU-002)
- ❌ Dashboard metrics page (HU-024)
- ❌ Reports and exports (HU-025)

## Common Development Tasks

### Adding a New Entity/Module
1. Create type definitions in `src/types/new-entity.ts`
2. Export types from `src/types/index.ts`
3. Create service in `src/services/new-entity.service.ts` following the pattern
4. Export singleton instance: `export const newEntityService = new NewEntityService()`
5. Add mock data to `public/data/new-entity.json`
6. Create page in `src/pages/new-entity.ts` with `render()` method
7. Add route in `src/router/router.ts`

### Working with Mock Data
- Mock data files are in `public/data/*.json`
- Changes to JSON files require page refresh
- MockApiService has in-memory cache - use `MockApiService.invalidateCache()` to clear

### Debugging
- All service calls are logged to console by MockApiService
- Use browser DevTools Network tab to see simulated API calls
- TypeScript errors appear in terminal and browser console

## Vite Configuration Notes

- Development server runs on port 3000
- Browser auto-opens on `npm run dev`
- Path aliases require both `tsconfig.json` and `vite.config.ts` configuration
- HMR (Hot Module Replacement) enabled for fast development
- Static assets served from `public/` directory
