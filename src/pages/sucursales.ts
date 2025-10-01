import { sucursalesService } from '@/services';
import { SucursalDto } from '@/types';
import { LoadingComponent } from '@/components/ui/loading';
import { notificationService } from '@/components/ui/notification';

export class SucursalesPage {
  private sucursales: SucursalDto[] = [];

  async render(container: HTMLElement): Promise<void> {
    container.innerHTML = `
      <div class="container mx-auto px-4 py-8">
        <div class="flex justify-between items-center mb-6">
          <h1 class="text-3xl font-bold text-gray-900">🏪 Sucursales</h1>
        </div>

        <div id="sucursales-content" class="bg-white rounded-lg shadow">
          ${LoadingComponent.create().outerHTML}
        </div>
      </div>
    `;

    await this.loadSucursales(container);
  }

  private async loadSucursales(container: HTMLElement): Promise<void> {
    try {
      this.sucursales = await sucursalesService.getAll();
      this.renderTable(container);
    } catch (error) {
      console.error('Error cargando sucursales:', error);
      notificationService.error('Error al cargar las sucursales');
    }
  }

  private renderTable(container: HTMLElement): void {
    const content = container.querySelector('#sucursales-content');
    if (!content) return;

    content.innerHTML = `
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Empresa</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dirección</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Horario</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Promociones</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            ${this.sucursales.map(sucursal => this.renderRow(sucursal)).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  private renderRow(sucursal: SucursalDto): string {
    return `
      <tr class="hover:bg-gray-50">
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm font-medium text-gray-900">${sucursal.nombre}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${sucursal.empresa}</td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm text-gray-900">${sucursal.domicilio.calle} ${sucursal.domicilio.numero}</div>
          <div class="text-xs text-gray-500">${sucursal.domicilio.localidad}, ${sucursal.domicilio.provincia}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          ${sucursal.horarioApertura} - ${sucursal.horarioCierre}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          <span class="badge-blue">${sucursal.cantidadPromociones}</span>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          ${sucursal.abierta
            ? '<span class="badge-green">Abierta</span>'
            : '<span class="badge-yellow">Cerrada</span>'}
        </td>
      </tr>
    `;
  }
}
