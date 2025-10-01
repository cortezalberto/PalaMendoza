import { empresasService } from '@/services/empresas.service';
import { sucursalesService } from '@/services/sucursales.service';
import { promocionesService } from '@/services/promociones.service';
import { articulosService } from '@/services/articulos.service';
import { clientesService } from '@/services/clientes.service';
import { LoadingComponent } from '@/components/ui/loading';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { PromocionDto } from '@/types';

export class DashboardPage {
  async render(container: HTMLElement): Promise<void> {
    container.innerHTML = '';

    // Breadcrumb
    const breadcrumb = Breadcrumb.create([
      { label: 'Inicio', path: '/' },
      { label: 'Dashboard' }
    ]);
    container.appendChild(breadcrumb);

    // Contenedor principal
    const mainContent = document.createElement('div');
    mainContent.className = 'container mx-auto px-4 py-8';
    mainContent.innerHTML = `
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Dashboard Administrativo</h1>
        <p class="text-gray-600 mt-2">Resumen ejecutivo del sistema de gestión</p>
      </div>

      <div id="dashboard-content">
        <!-- Loading inicial -->
      </div>
    `;

    container.appendChild(mainContent);

    // Cargar datos
    await this.loadData();
  }

  private async loadData(): Promise<void> {
    const contentContainer = document.getElementById('dashboard-content');
    if (!contentContainer) return;

    contentContainer.innerHTML = '';
    contentContainer.appendChild(LoadingComponent.create());

    try {
      // Cargar todos los datos en paralelo
      const [empresas, sucursales, promociones, articulos, clientes] = await Promise.all([
        empresasService.getAll(),
        sucursalesService.getAll(),
        promocionesService.getAll(),
        articulosService.getAll(),
        clientesService.getAll()
      ]);

      // Calcular métricas
      const empresasActivas = empresas.filter(e => !e.eliminado).length;
      const promocionesVigentes = promociones.filter(p => p.vigente).length;
      const sucursalesAbiertas = this.contarSucursalesAbiertas(sucursales);

      // Renderizar dashboard
      contentContainer.innerHTML = `
        <!-- Tarjetas de métricas -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          ${this.createMetricCard('Empresas Activas', empresasActivas, 'bg-blue-500', `
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            </svg>
          `, `/empresas`)}

          ${this.createMetricCard('Sucursales', sucursales.length, 'bg-green-500', `
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
          `, `/sucursales`, `${sucursalesAbiertas} abiertas`)}

          ${this.createMetricCard('Promociones Vigentes', promocionesVigentes, 'bg-purple-500', `
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
            </svg>
          `, `/promociones`)}

          ${this.createMetricCard('Artículos', articulos.length, 'bg-orange-500', `
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
            </svg>
          `, `/articulos`)}
        </div>

        <!-- Sección de gráficos y listas -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Próximas promociones a vencer -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <svg class="w-5 h-5 mr-2 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Próximas a vencer
            </h2>
            ${this.renderProximasAVencer(promociones)}
          </div>

          <!-- Distribución de promociones por tipo -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <svg class="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
              Promociones por Tipo
            </h2>
            ${this.renderPromocionPorTipo(promociones)}
          </div>

          <!-- Clientes frecuentes -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <svg class="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
              Clientes Frecuentes
            </h2>
            ${this.renderClientesFrecuentes(clientes)}
          </div>

          <!-- Accesos rápidos -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <svg class="w-5 h-5 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
              Accesos Rápidos
            </h2>
            <div class="grid grid-cols-2 gap-3">
              ${this.createQuickLink('Crear Empresa', '/empresas', 'bg-blue-50 text-blue-700 hover:bg-blue-100')}
              ${this.createQuickLink('Nueva Promoción', '/promociones', 'bg-purple-50 text-purple-700 hover:bg-purple-100')}
              ${this.createQuickLink('Nuevo Cliente', '/clientes', 'bg-green-50 text-green-700 hover:bg-green-100')}
              ${this.createQuickLink('Nuevo Artículo', '/articulos', 'bg-orange-50 text-orange-700 hover:bg-orange-100')}
            </div>
          </div>
        </div>
      `;

      // Agregar event listeners a los enlaces
      this.attachEventListeners();

    } catch (error) {
      console.error('Error cargando datos del dashboard:', error);
      contentContainer.innerHTML = `
        <div class="p-8 text-center text-red-600 bg-white rounded-lg shadow">
          Error al cargar los datos del dashboard
        </div>
      `;
    }
  }

  private createMetricCard(title: string, value: number, colorClass: string, icon: string, link?: string, subtitle?: string): string {
    return `
      <div class="bg-white rounded-lg shadow-md p-6 ${link ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''}" ${link ? `onclick="window.router.navigate('${link}')"` : ''}>
        <div class="flex items-center justify-between">
          <div class="flex-1">
            <p class="text-sm font-medium text-gray-600 mb-1">${title}</p>
            <p class="text-3xl font-bold text-gray-900">${value}</p>
            ${subtitle ? `<p class="text-xs text-gray-500 mt-1">${subtitle}</p>` : ''}
          </div>
          <div class="${colorClass} text-white p-3 rounded-lg">
            ${icon}
          </div>
        </div>
      </div>
    `;
  }

  private renderProximasAVencer(promociones: PromocionDto[]): string {
    const ahora = new Date();
    const proximasAVencer = promociones
      .filter(p => {
        const fechaHasta = new Date(p.fechaHasta);
        const diasRestantes = Math.ceil((fechaHasta.getTime() - ahora.getTime()) / (1000 * 60 * 60 * 24));
        return diasRestantes > 0 && diasRestantes <= 7 && p.vigente;
      })
      .sort((a, b) => new Date(a.fechaHasta).getTime() - new Date(b.fechaHasta).getTime())
      .slice(0, 5);

    if (proximasAVencer.length === 0) {
      return '<p class="text-gray-500 text-sm">No hay promociones próximas a vencer</p>';
    }

    return `
      <ul class="space-y-3">
        ${proximasAVencer.map(p => {
          const fechaHasta = new Date(p.fechaHasta);
          const diasRestantes = Math.ceil((fechaHasta.getTime() - ahora.getTime()) / (1000 * 60 * 60 * 24));
          return `
            <li class="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <div class="flex-1">
                <p class="font-medium text-gray-900 text-sm">${p.nombre}</p>
                <p class="text-xs text-gray-600">${p.sucursal}</p>
              </div>
              <span class="px-2 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-800">
                ${diasRestantes} día${diasRestantes !== 1 ? 's' : ''}
              </span>
            </li>
          `;
        }).join('')}
      </ul>
    `;
  }

  private renderPromocionPorTipo(promociones: PromocionDto[]): string {
    const conteo = {
      PROMOCION1: 0,
      HAPPYHOUR: 0,
      DESCUENTO: 0
    };

    promociones.forEach(p => {
      if (p.tipoPromocion in conteo) {
        conteo[p.tipoPromocion as keyof typeof conteo]++;
      }
    });

    const total = Object.values(conteo).reduce((a, b) => a + b, 0);

    const tipos = [
      { tipo: 'PROMOCION1', label: 'Promoción Especial', color: 'bg-blue-500', count: conteo.PROMOCION1 },
      { tipo: 'HAPPYHOUR', label: 'Happy Hour', color: 'bg-yellow-500', count: conteo.HAPPYHOUR },
      { tipo: 'DESCUENTO', label: 'Descuento', color: 'bg-green-500', count: conteo.DESCUENTO }
    ];

    return `
      <div class="space-y-3">
        ${tipos.map(({ label, color, count }) => {
          const porcentaje = total > 0 ? Math.round((count / total) * 100) : 0;
          return `
            <div>
              <div class="flex items-center justify-between mb-1">
                <span class="text-sm font-medium text-gray-700">${label}</span>
                <span class="text-sm text-gray-600">${count} (${porcentaje}%)</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="${color} h-2 rounded-full transition-all duration-500" style="width: ${porcentaje}%"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  private renderClientesFrecuentes(clientes: any[]): string {
    const frecuentes = clientes
      .filter(c => (c.totalPedidos || 0) > 0)
      .sort((a, b) => (b.totalPedidos || 0) - (a.totalPedidos || 0))
      .slice(0, 5);

    if (frecuentes.length === 0) {
      return '<p class="text-gray-500 text-sm">No hay datos de clientes</p>';
    }

    return `
      <ul class="space-y-2">
        ${frecuentes.map(c => `
          <li class="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span class="text-green-600 font-semibold text-sm">${c.nombre.charAt(0)}</span>
              </div>
              <span class="text-sm text-gray-900">${c.nombre}</span>
            </div>
            <span class="text-xs font-semibold text-gray-600">${c.totalPedidos || 0} pedidos</span>
          </li>
        `).join('')}
      </ul>
    `;
  }

  private createQuickLink(label: string, path: string, colorClass: string): string {
    return `
      <a
        href="${path}"
        onclick="event.preventDefault(); window.router.navigate('${path}')"
        class="quick-link p-3 rounded-lg ${colorClass} transition-colors text-center text-sm font-medium"
      >
        ${label}
      </a>
    `;
  }

  private contarSucursalesAbiertas(sucursales: any[]): number {
    const ahora = new Date();
    const horaActual = ahora.getHours() * 60 + ahora.getMinutes();

    return sucursales.filter(s => {
      const apertura = this.timeToMinutes(s.horarioApertura);
      const cierre = this.timeToMinutes(s.horarioCierre);
      return horaActual >= apertura && horaActual <= cierre;
    }).length;
  }

  private timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  private attachEventListeners(): void {
    // Los event listeners se agregan mediante onclick en el HTML
    // debido a que el router ya está disponible globalmente
  }
}
