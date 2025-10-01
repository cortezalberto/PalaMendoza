import { LoginPage } from '@/pages/login';
import { DashboardPage } from '@/pages/dashboard';
import { EmpresasPage } from '@/pages/empresas';
import { SucursalesPage } from '@/pages/sucursales';
import { PromocionesPage } from '@/pages/promociones';
import { ArticulosPage } from '@/pages/articulos';
import { ClientesPage } from '@/pages/clientes';
import { CategoriasPage } from '@/pages/categorias';

interface Route {
  path: string;
  handler: () => void | Promise<void>;
}

class Router {
  private routes: Route[] = [];

  addRoute(path: string, handler: () => void | Promise<void>): void {
    this.routes.push({ path, handler });
  }

  navigate(path: string): void {
    window.history.pushState({}, '', path);
    this.handleRoute();
  }

  private async handleRoute(): Promise<void> {
    const path = window.location.pathname;
    const route = this.routes.find(r => r.path === path);

    if (route) {
      await route.handler();
    } else {
      this.handleNotFound();
    }
  }

  private handleNotFound(): void {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = `
        <div class="min-h-screen flex items-center justify-center">
          <div class="text-center">
            <h1 class="text-4xl font-bold text-gray-900 mb-4">404</h1>
            <p class="text-gray-600 mb-4">Página no encontrada</p>
            <button onclick="window.router.navigate('/')" class="btn-primary">
              Volver al inicio
            </button>
          </div>
        </div>
      `;
    }
  }

  init(): void {
    // Configurar rutas
    this.addRoute('/', () => this.renderHome());
    this.addRoute('/login', async () => {
      const app = document.getElementById('app');
      if (app) {
        const page = new LoginPage();
        await page.render(app);
      }
    });
    this.addRoute('/dashboard', async () => {
      const app = document.getElementById('app');
      if (app) {
        const page = new DashboardPage();
        await page.render(app);
      }
    });
    this.addRoute('/empresas', async () => {
      const app = document.getElementById('app');
      if (app) {
        const page = new EmpresasPage();
        await page.render(app);
      }
    });
    this.addRoute('/sucursales', async () => {
      const app = document.getElementById('app');
      if (app) {
        const page = new SucursalesPage();
        await page.render(app);
      }
    });
    this.addRoute('/promociones', async () => {
      const app = document.getElementById('app');
      if (app) {
        const page = new PromocionesPage();
        await page.render(app);
      }
    });
    this.addRoute('/articulos', async () => {
      const app = document.getElementById('app');
      if (app) {
        const page = new ArticulosPage();
        await page.render(app);
      }
    });
    this.addRoute('/clientes', async () => {
      const app = document.getElementById('app');
      if (app) {
        const page = new ClientesPage();
        await page.render(app);
      }
    });
    this.addRoute('/categorias', async () => {
      const app = document.getElementById('app');
      if (app) {
        const page = new CategoriasPage();
        await page.render(app);
      }
    });

    // Manejar navegación
    window.addEventListener('popstate', () => this.handleRoute());

    // Cargar ruta inicial
    this.handleRoute();
  }

  private renderHome(): void {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = `
        <div class="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
          <!-- Header -->
          <nav class="bg-white shadow-md">
            <div class="container mx-auto px-4 py-4">
              <div class="flex items-center justify-between">
                <h1 class="text-2xl font-bold text-primary-600">🍽️ Dashboard Restaurante</h1>
                <div class="flex gap-3 flex-wrap">
                  <a href="/dashboard" class="text-gray-700 hover:text-primary-600 font-medium text-sm" onclick="event.preventDefault(); window.router.navigate('/dashboard')">
                    Dashboard
                  </a>
                  <a href="/empresas" class="text-gray-700 hover:text-primary-600 font-medium text-sm" onclick="event.preventDefault(); window.router.navigate('/empresas')">
                    Empresas
                  </a>
                  <a href="/sucursales" class="text-gray-700 hover:text-primary-600 font-medium text-sm" onclick="event.preventDefault(); window.router.navigate('/sucursales')">
                    Sucursales
                  </a>
                  <a href="/promociones" class="text-gray-700 hover:text-primary-600 font-medium text-sm" onclick="event.preventDefault(); window.router.navigate('/promociones')">
                    Promociones
                  </a>
                  <a href="/articulos" class="text-gray-700 hover:text-primary-600 font-medium text-sm" onclick="event.preventDefault(); window.router.navigate('/articulos')">
                    Artículos
                  </a>
                  <a href="/clientes" class="text-gray-700 hover:text-primary-600 font-medium text-sm" onclick="event.preventDefault(); window.router.navigate('/clientes')">
                    Clientes
                  </a>
                  <a href="/categorias" class="text-gray-700 hover:text-primary-600 font-medium text-sm" onclick="event.preventDefault(); window.router.navigate('/categorias')">
                    Categorías
                  </a>
                </div>
              </div>
            </div>
          </nav>

          <!-- Hero -->
          <div class="container mx-auto px-4 py-16">
            <div class="max-w-4xl mx-auto">
              <div class="card text-center">
                <h1 class="text-4xl font-bold text-gray-900 mb-4">
                  🍽️ Dashboard Administrativo
                </h1>
                <p class="text-xl text-gray-600 mb-8">
                  Sistema de Gestión de Restaurante
                </p>

                <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-12">
                  <a href="/dashboard" onclick="event.preventDefault(); window.router.navigate('/dashboard')"
                     class="card hover:shadow-xl transition-shadow cursor-pointer">
                    <div class="text-3xl mb-3">📊</div>
                    <h3 class="text-base font-semibold mb-1">Dashboard</h3>
                    <p class="text-gray-600 text-xs">Métricas y reportes</p>
                    <div class="mt-3 text-primary-600 font-medium text-sm">Ver →</div>
                  </a>

                  <a href="/empresas" onclick="event.preventDefault(); window.router.navigate('/empresas')"
                     class="card hover:shadow-xl transition-shadow cursor-pointer">
                    <div class="text-3xl mb-3">🏢</div>
                    <h3 class="text-base font-semibold mb-1">Empresas</h3>
                    <p class="text-gray-600 text-xs">Gestiona empresas</p>
                    <div class="mt-3 text-primary-600 font-medium text-sm">Ver →</div>
                  </a>

                  <a href="/sucursales" onclick="event.preventDefault(); window.router.navigate('/sucursales')"
                     class="card hover:shadow-xl transition-shadow cursor-pointer">
                    <div class="text-3xl mb-3">🏪</div>
                    <h3 class="text-base font-semibold mb-1">Sucursales</h3>
                    <p class="text-gray-600 text-xs">Administra ubicaciones</p>
                    <div class="mt-3 text-primary-600 font-medium text-sm">Ver →</div>
                  </a>

                  <a href="/promociones" onclick="event.preventDefault(); window.router.navigate('/promociones')"
                     class="card hover:shadow-xl transition-shadow cursor-pointer">
                    <div class="text-3xl mb-3">🎯</div>
                    <h3 class="text-base font-semibold mb-1">Promociones</h3>
                    <p class="text-gray-600 text-xs">Ofertas y descuentos</p>
                    <div class="mt-3 text-primary-600 font-medium text-sm">Ver →</div>
                  </a>

                  <a href="/articulos" onclick="event.preventDefault(); window.router.navigate('/articulos')"
                     class="card hover:shadow-xl transition-shadow cursor-pointer">
                    <div class="text-3xl mb-3">📦</div>
                    <h3 class="text-base font-semibold mb-1">Artículos</h3>
                    <p class="text-gray-600 text-xs">Catálogo de productos</p>
                    <div class="mt-3 text-primary-600 font-medium text-sm">Ver →</div>
                  </a>

                  <a href="/clientes" onclick="event.preventDefault(); window.router.navigate('/clientes')"
                     class="card hover:shadow-xl transition-shadow cursor-pointer">
                    <div class="text-3xl mb-3">👥</div>
                    <h3 class="text-base font-semibold mb-1">Clientes</h3>
                    <p class="text-gray-600 text-xs">Base de datos</p>
                    <div class="mt-3 text-primary-600 font-medium text-sm">Ver →</div>
                  </a>

                  <a href="/categorias" onclick="event.preventDefault(); window.router.navigate('/categorias')"
                     class="card hover:shadow-xl transition-shadow cursor-pointer">
                    <div class="text-3xl mb-3">🏷️</div>
                    <h3 class="text-base font-semibold mb-1">Categorías</h3>
                    <p class="text-gray-600 text-xs">Organiza productos</p>
                    <div class="mt-3 text-primary-600 font-medium text-sm">Ver →</div>
                  </a>

                  <a href="/login" onclick="event.preventDefault(); window.router.navigate('/login')"
                     class="card hover:shadow-xl transition-shadow cursor-pointer border-2 border-primary-600">
                    <div class="text-3xl mb-3">🔐</div>
                    <h3 class="text-base font-semibold mb-1">Login</h3>
                    <p class="text-gray-600 text-xs">Autenticación</p>
                    <div class="mt-3 text-primary-600 font-medium text-sm">Ver →</div>
                  </a>
                </div>

                <div class="mt-12 p-6 bg-blue-50 rounded-lg">
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">✨ Modo Mock Activado</h3>
                  <p class="text-gray-600">
                    Usando datos JSON locales sin necesidad del backend
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }
}

export const router = new Router();

// Exponer router globalmente para eventos onclick
(window as any).router = router;
