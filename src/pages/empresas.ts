import { empresasService } from '@/services';
import { EmpresaDto } from '@/types';
import { LoadingComponent } from '@/components/ui/loading';
import { notificationService } from '@/components/ui/notification';

export class EmpresasPage {
  private empresas: EmpresaDto[] = [];

  async render(container: HTMLElement): Promise<void> {
    container.innerHTML = `
      <div class="container mx-auto px-4 py-8">
        <div class="flex justify-between items-center mb-6">
          <h1 class="text-3xl font-bold text-gray-900">🏢 Empresas</h1>
        </div>

        <div id="empresas-content" class="bg-white rounded-lg shadow">
          ${LoadingComponent.create().outerHTML}
        </div>
      </div>
    `;

    await this.loadEmpresas(container);
  }

  private async loadEmpresas(container: HTMLElement): Promise<void> {
    try {
      this.empresas = await empresasService.getAll();
      this.renderTable(container);
    } catch (error) {
      console.error('Error cargando empresas:', error);
      notificationService.error('Error al cargar las empresas');
    }
  }

  private renderTable(container: HTMLElement): void {
    const content = container.querySelector('#empresas-content');
    if (!content) return;

    content.innerHTML = `
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Razón Social</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CUIL</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            ${this.empresas.map(empresa => this.renderRow(empresa)).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  private renderRow(empresa: EmpresaDto): string {
    return `
      <tr class="hover:bg-gray-50">
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${empresa.id}</td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm font-medium text-gray-900">${empresa.nombre}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${empresa.razonSocial}</td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${empresa.cuil}</td>
        <td class="px-6 py-4 whitespace-nowrap">
          ${empresa.eliminado
            ? '<span class="badge-red">Eliminado</span>'
            : '<span class="badge-green">Activo</span>'}
        </td>
      </tr>
    `;
  }
}
