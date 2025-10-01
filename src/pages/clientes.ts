import { ClienteDto, CreateClienteRequest } from '@/types';
import { clientesService } from '@/services/clientes.service';
import { LoadingComponent } from '@/components/ui/loading';
import { notificationService } from '@/components/ui/notification';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { Modal, confirmModal } from '@/components/ui/modal';

export class ClientesPage {
  private clientes: ClienteDto[] = [];
  private filteredClientes: ClienteDto[] = [];
  private currentPage = 1;
  private itemsPerPage = 20;
  private searchTerm = '';

  async render(container: HTMLElement): Promise<void> {
    container.innerHTML = '';

    // Breadcrumb
    const breadcrumb = Breadcrumb.create([
      { label: 'Inicio', path: '/' },
      { label: 'Clientes' }
    ]);
    container.appendChild(breadcrumb);

    // Contenedor principal
    const mainContent = document.createElement('div');
    mainContent.className = 'container mx-auto px-4 py-8';
    mainContent.innerHTML = `
      <div class="mb-6">
        <h1 class="text-3xl font-bold text-gray-900">Gestión de Clientes</h1>
        <p class="text-gray-600 mt-2">Administra la base de datos de clientes del restaurante</p>
      </div>

      <!-- Filtros y acciones -->
      <div class="bg-white rounded-lg shadow-md p-4 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Búsqueda -->
          <div class="md:col-span-2">
            <input
              type="text"
              id="search-input"
              placeholder="Buscar por nombre o email..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <!-- Botón crear -->
          <div>
            <button
              id="btn-create"
              class="w-full bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              + Nuevo Cliente
            </button>
          </div>
        </div>
      </div>

      <!-- Tabla de clientes -->
      <div id="clientes-table-container" class="bg-white rounded-lg shadow-md overflow-hidden">
        <!-- Loading inicial -->
      </div>
    `;

    container.appendChild(mainContent);

    // Cargar datos
    await this.loadData();

    // Event listeners
    this.attachEventListeners();
  }

  private async loadData(): Promise<void> {
    const tableContainer = document.getElementById('clientes-table-container');
    if (!tableContainer) return;

    tableContainer.innerHTML = '';
    tableContainer.appendChild(LoadingComponent.create());

    try {
      this.clientes = await clientesService.getAll();
      this.filteredClientes = [...this.clientes];
      this.renderTable();
    } catch (error) {
      console.error('Error cargando clientes:', error);
      tableContainer.innerHTML = `
        <div class="p-8 text-center text-red-600">
          Error al cargar los clientes
        </div>
      `;
    }
  }

  private renderTable(): void {
    const container = document.getElementById('clientes-table-container');
    if (!container) return;

    if (this.filteredClientes.length === 0) {
      container.innerHTML = `
        <div class="p-8 text-center text-gray-500">
          <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          <p>No se encontraron clientes</p>
        </div>
      `;
      return;
    }

    // Calcular paginación
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    const paginatedClientes = this.filteredClientes.slice(start, end);
    const totalPages = Math.ceil(this.filteredClientes.length / this.itemsPerPage);

    container.innerHTML = `
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teléfono</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Registro</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Pedidos</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            ${paginatedClientes.map(cliente => `
              <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span class="text-primary-600 font-semibold">${cliente.nombre.charAt(0).toUpperCase()}</span>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">${cliente.nombre}</div>
                      ${cliente.domicilio ? `<div class="text-sm text-gray-500">${cliente.domicilio}</div>` : ''}
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900">${cliente.email}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900">${cliente.telefono}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  ${new Date(cliente.fechaRegistro).toLocaleDateString('es-AR')}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 py-1 text-xs font-semibold rounded-full ${(cliente.totalPedidos || 0) > 10 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}">
                    ${cliente.totalPedidos || 0} pedidos
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    class="btn-edit text-primary-600 hover:text-primary-900 mr-3"
                    data-id="${cliente.id}"
                  >
                    Editar
                  </button>
                  <button
                    class="btn-delete text-red-600 hover:text-red-900"
                    data-id="${cliente.id}"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <!-- Paginación -->
      ${totalPages > 1 ? `
        <div class="bg-gray-50 px-4 py-3 border-t border-gray-200 sm:px-6">
          <div class="flex items-center justify-between">
            <div class="text-sm text-gray-700">
              Mostrando <span class="font-medium">${start + 1}</span> a <span class="font-medium">${Math.min(end, this.filteredClientes.length)}</span> de <span class="font-medium">${this.filteredClientes.length}</span> clientes
            </div>
            <div class="flex gap-2">
              <button
                id="btn-prev"
                class="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 ${this.currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}"
                ${this.currentPage === 1 ? 'disabled' : ''}
              >
                Anterior
              </button>
              <button
                id="btn-next"
                class="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 ${this.currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}"
                ${this.currentPage === totalPages ? 'disabled' : ''}
              >
                Siguiente
              </button>
            </div>
          </div>
        </div>
      ` : ''}
    `;

    this.attachTableEventListeners();
  }

  private attachEventListeners(): void {
    // Búsqueda
    const searchInput = document.getElementById('search-input') as HTMLInputElement;
    searchInput?.addEventListener('input', (e) => {
      this.searchTerm = (e.target as HTMLInputElement).value.toLowerCase();
      this.applyFilters();
    });

    // Botón crear
    const btnCreate = document.getElementById('btn-create');
    btnCreate?.addEventListener('click', () => this.openCreateModal());
  }

  private attachTableEventListeners(): void {
    // Botones de editar
    document.querySelectorAll('.btn-edit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt((e.target as HTMLElement).getAttribute('data-id') || '0');
        this.openEditModal(id);
      });
    });

    // Botones de eliminar
    document.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt((e.target as HTMLElement).getAttribute('data-id') || '0');
        this.confirmDelete(id);
      });
    });

    // Paginación
    document.getElementById('btn-prev')?.addEventListener('click', () => {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.renderTable();
      }
    });

    document.getElementById('btn-next')?.addEventListener('click', () => {
      const totalPages = Math.ceil(this.filteredClientes.length / this.itemsPerPage);
      if (this.currentPage < totalPages) {
        this.currentPage++;
        this.renderTable();
      }
    });
  }

  private applyFilters(): void {
    this.filteredClientes = this.clientes.filter(cliente => {
      return cliente.nombre.toLowerCase().includes(this.searchTerm) ||
             cliente.email.toLowerCase().includes(this.searchTerm);
    });

    this.currentPage = 1;
    this.renderTable();
  }

  private openCreateModal(): void {
    const formContent = this.createClienteForm();
    const modal = new Modal({
      title: 'Crear Nuevo Cliente',
      content: formContent,
      size: 'large'
    });

    const form = formContent.querySelector('#cliente-form') as HTMLFormElement;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleCreateSubmit(form, modal);
    });

    modal.open();
  }

  private openEditModal(id: number): void {
    const cliente = this.clientes.find(c => c.id === id);
    if (!cliente) return;

    const formContent = this.createClienteForm(cliente);
    const modal = new Modal({
      title: `Editar Cliente: ${cliente.nombre}`,
      content: formContent,
      size: 'large'
    });

    const form = formContent.querySelector('#cliente-form') as HTMLFormElement;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleEditSubmit(id, form, modal);
    });

    modal.open();
  }

  private createClienteForm(cliente?: ClienteDto): HTMLElement {
    const form = document.createElement('form');
    form.id = 'cliente-form';
    form.className = 'space-y-4';
    form.innerHTML = `
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Nombre completo *</label>
        <input
          type="text"
          name="nombre"
          value="${cliente?.nombre || ''}"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          placeholder="Juan Pérez"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
        <input
          type="email"
          name="email"
          value="${cliente?.email || ''}"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          placeholder="cliente@email.com"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Teléfono *</label>
        <input
          type="tel"
          name="telefono"
          value="${cliente?.telefono || ''}"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          placeholder="+54 11 1234-5678"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Domicilio</label>
        <input
          type="text"
          name="domicilio"
          value="${cliente?.domicilio || ''}"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          placeholder="Calle 123, Ciudad"
        />
      </div>

      <div class="flex gap-3 justify-end pt-4 border-t">
        <button
          type="button"
          class="btn-cancel px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          ${cliente ? 'Actualizar' : 'Crear'} Cliente
        </button>
      </div>
    `;

    return form;
  }

  private async handleCreateSubmit(form: HTMLFormElement, modal: Modal): Promise<void> {
    const formData = new FormData(form);
    const data: CreateClienteRequest = {
      nombre: formData.get('nombre') as string,
      email: formData.get('email') as string,
      telefono: formData.get('telefono') as string,
      domicilio: formData.get('domicilio') as string || undefined
    };

    try {
      await clientesService.create(data);
      notificationService.success('Cliente creado correctamente');
      modal.close();
      await this.loadData();
    } catch (error) {
      console.error('Error creando cliente:', error);
      notificationService.error('Error al crear el cliente');
    }
  }

  private async handleEditSubmit(id: number, form: HTMLFormElement, modal: Modal): Promise<void> {
    const formData = new FormData(form);
    const data: CreateClienteRequest = {
      nombre: formData.get('nombre') as string,
      email: formData.get('email') as string,
      telefono: formData.get('telefono') as string,
      domicilio: formData.get('domicilio') as string || undefined
    };

    try {
      await clientesService.update(id, data);
      notificationService.success('Cliente actualizado correctamente');
      modal.close();
      await this.loadData();
    } catch (error) {
      console.error('Error actualizando cliente:', error);
      notificationService.error('Error al actualizar el cliente');
    }
  }

  private confirmDelete(id: number): void {
    const cliente = this.clientes.find(c => c.id === id);
    if (!cliente) return;

    const modal = confirmModal({
      title: 'Confirmar eliminación',
      message: `¿Estás seguro de que deseas eliminar el cliente "${cliente.nombre}"?`,
      confirmText: 'Eliminar',
      cancelText: 'Cancelar',
      onConfirm: async () => {
        try {
          await clientesService.delete(id);
          notificationService.success('Cliente eliminado correctamente');
          await this.loadData();
        } catch (error) {
          console.error('Error eliminando cliente:', error);
          notificationService.error('Error al eliminar el cliente');
        }
      }
    });

    modal.open();
  }
}
