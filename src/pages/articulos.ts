import { ArticuloDto } from '@/types';
import { articulosService } from '@/services/articulos.service';
import { categoriasService } from '@/services/categorias.service';
import { LoadingComponent } from '@/components/ui/loading';
import { notificationService } from '@/components/ui/notification';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { Modal, confirmModal } from '@/components/ui/modal';

export class ArticulosPage {
  private articulos: ArticuloDto[] = [];
  private filteredArticulos: ArticuloDto[] = [];
  private currentPage = 1;
  private itemsPerPage = 20;
  private searchTerm = '';
  private categoriaFilter = '';

  async render(container: HTMLElement): Promise<void> {
    container.innerHTML = '';

    // Breadcrumb
    const breadcrumb = Breadcrumb.create([
      { label: 'Inicio', path: '/' },
      { label: 'Artículos' }
    ]);
    container.appendChild(breadcrumb);

    // Contenedor principal
    const mainContent = document.createElement('div');
    mainContent.className = 'container mx-auto px-4 py-8';
    mainContent.innerHTML = `
      <div class="mb-6">
        <h1 class="text-3xl font-bold text-gray-900">Gestión de Artículos</h1>
        <p class="text-gray-600 mt-2">Administra el catálogo de productos del restaurante</p>
      </div>

      <!-- Filtros y acciones -->
      <div class="bg-white rounded-lg shadow-md p-4 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <!-- Búsqueda -->
          <div class="md:col-span-2">
            <input
              type="text"
              id="search-input"
              placeholder="Buscar por nombre..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <!-- Filtro por categoría -->
          <div>
            <select
              id="categoria-filter"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Todas las categorías</option>
            </select>
          </div>

          <!-- Botón crear -->
          <div>
            <button
              id="btn-create"
              class="w-full bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              + Nuevo Artículo
            </button>
          </div>
        </div>
      </div>

      <!-- Tabla de artículos -->
      <div id="articulos-table-container" class="bg-white rounded-lg shadow-md overflow-hidden">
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
    const tableContainer = document.getElementById('articulos-table-container');
    if (!tableContainer) return;

    tableContainer.innerHTML = '';
    tableContainer.appendChild(LoadingComponent.create());

    try {
      // Cargar artículos y categorías
      const [articulosData, categorias] = await Promise.all([
        articulosService.getAll(),
        categoriasService.getAll()
      ]);

      this.articulos = articulosData;
      this.filteredArticulos = [...this.articulos];

      // Cargar categorías en el filtro
      const categoriaSelect = document.getElementById('categoria-filter') as HTMLSelectElement;
      if (categoriaSelect) {
        categorias.forEach(cat => {
          const option = document.createElement('option');
          option.value = cat.id.toString();
          option.textContent = cat.denominacion;
          categoriaSelect.appendChild(option);
        });
      }

      this.renderTable();

    } catch (error) {
      console.error('Error cargando artículos:', error);
      tableContainer.innerHTML = `
        <div class="p-8 text-center text-red-600">
          Error al cargar los artículos
        </div>
      `;
    }
  }

  private renderTable(): void {
    const container = document.getElementById('articulos-table-container');
    if (!container) return;

    if (this.filteredArticulos.length === 0) {
      container.innerHTML = `
        <div class="p-8 text-center text-gray-500">
          <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
          </svg>
          <p>No se encontraron artículos</p>
        </div>
      `;
      return;
    }

    // Calcular paginación
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    const paginatedArticulos = this.filteredArticulos.slice(start, end);
    const totalPages = Math.ceil(this.filteredArticulos.length / this.itemsPerPage);

    container.innerHTML = `
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio Venta</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio Compra</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            ${paginatedArticulos.map(articulo => `
              <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-medium text-gray-900">${articulo.denominacion}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                    ${articulo.categoria || 'Sin categoría'}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  $${articulo.precioVenta.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  $${articulo.precioCompra.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="text-sm ${articulo.stockActual > 0 ? 'text-green-600' : 'text-red-600'}">
                    ${articulo.stockActual} ${articulo.unidadMedida}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    class="btn-edit text-primary-600 hover:text-primary-900 mr-3"
                    data-id="${articulo.id}"
                  >
                    Editar
                  </button>
                  <button
                    class="btn-delete text-red-600 hover:text-red-900"
                    data-id="${articulo.id}"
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
              Mostrando <span class="font-medium">${start + 1}</span> a <span class="font-medium">${Math.min(end, this.filteredArticulos.length)}</span> de <span class="font-medium">${this.filteredArticulos.length}</span> artículos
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

    // Filtro de categoría
    const categoriaFilter = document.getElementById('categoria-filter') as HTMLSelectElement;
    categoriaFilter?.addEventListener('change', (e) => {
      this.categoriaFilter = (e.target as HTMLSelectElement).value;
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
      const totalPages = Math.ceil(this.filteredArticulos.length / this.itemsPerPage);
      if (this.currentPage < totalPages) {
        this.currentPage++;
        this.renderTable();
      }
    });
  }

  private applyFilters(): void {
    this.filteredArticulos = this.articulos.filter(articulo => {
      const matchesSearch = articulo.denominacion.toLowerCase().includes(this.searchTerm);
      const matchesCategoria = !this.categoriaFilter || articulo.categoriaId?.toString() === this.categoriaFilter;
      return matchesSearch && matchesCategoria;
    });

    this.currentPage = 1;
    this.renderTable();
  }

  private openCreateModal(): void {
    // Implementación del modal de creación
    const modal = new Modal({
      title: 'Crear Nuevo Artículo',
      content: 'Formulario de creación pendiente de implementar',
      size: 'large'
    });
    modal.open();
  }

  private openEditModal(id: number): void {
    const articulo = this.articulos.find(a => a.id === id);
    if (!articulo) return;

    const modal = new Modal({
      title: `Editar Artículo: ${articulo.denominacion}`,
      content: 'Formulario de edición pendiente de implementar',
      size: 'large'
    });
    modal.open();
  }

  private confirmDelete(id: number): void {
    const articulo = this.articulos.find(a => a.id === id);
    if (!articulo) return;

    const modal = confirmModal({
      title: 'Confirmar eliminación',
      message: `¿Estás seguro de que deseas eliminar el artículo "${articulo.denominacion}"?`,
      confirmText: 'Eliminar',
      cancelText: 'Cancelar',
      onConfirm: async () => {
        try {
          await articulosService.delete(id);
          notificationService.success('Artículo eliminado correctamente');
          await this.loadData();
        } catch (error) {
          console.error('Error eliminando artículo:', error);
          notificationService.error('Error al eliminar el artículo');
        }
      }
    });

    modal.open();
  }
}
