import { CategoriaDto, CreateCategoriaRequest } from '@/types';
import { categoriasService } from '@/services/categorias.service';
import { LoadingComponent } from '@/components/ui/loading';
import { notificationService } from '@/components/ui/notification';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { Modal, confirmModal } from '@/components/ui/modal';

export class CategoriasPage {
  private categorias: CategoriaDto[] = [];

  async render(container: HTMLElement): Promise<void> {
    container.innerHTML = '';

    // Breadcrumb
    const breadcrumb = Breadcrumb.create([
      { label: 'Inicio', path: '/' },
      { label: 'Categorías' }
    ]);
    container.appendChild(breadcrumb);

    // Contenedor principal
    const mainContent = document.createElement('div');
    mainContent.className = 'container mx-auto px-4 py-8';
    mainContent.innerHTML = `
      <div class="mb-6 flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Gestión de Categorías</h1>
          <p class="text-gray-600 mt-2">Organiza el catálogo de productos por categorías</p>
        </div>
        <button
          id="btn-create"
          class="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium"
        >
          + Nueva Categoría
        </button>
      </div>

      <!-- Lista de categorías -->
      <div id="categorias-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <!-- Loading inicial -->
      </div>
    `;

    container.appendChild(mainContent);

    // Cargar datos
    await this.loadData();

    // Event listeners
    const btnCreate = document.getElementById('btn-create');
    btnCreate?.addEventListener('click', () => this.openCreateModal());
  }

  private async loadData(): Promise<void> {
    const listContainer = document.getElementById('categorias-container');
    if (!listContainer) return;

    listContainer.innerHTML = '';
    listContainer.appendChild(LoadingComponent.create());

    try {
      this.categorias = await categoriasService.getAll();
      this.renderList();
    } catch (error) {
      console.error('Error cargando categorías:', error);
      listContainer.innerHTML = `
        <div class="col-span-full p-8 text-center text-red-600 bg-white rounded-lg shadow">
          Error al cargar las categorías
        </div>
      `;
    }
  }

  private renderList(): void {
    const container = document.getElementById('categorias-container');
    if (!container) return;

    if (this.categorias.length === 0) {
      container.innerHTML = `
        <div class="col-span-full p-8 text-center text-gray-500 bg-white rounded-lg shadow">
          <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
          </svg>
          <p>No hay categorías creadas</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.categorias.map(categoria => `
      <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
        <div class="flex items-start justify-between mb-4">
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">${categoria.denominacion}</h3>
            <p class="text-sm text-gray-600">
              ${categoria.cantidadArticulos || 0} artículo${(categoria.cantidadArticulos || 0) !== 1 ? 's' : ''}
            </p>
          </div>
          <div class="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
            </svg>
          </div>
        </div>

        <div class="flex gap-2 pt-4 border-t border-gray-200">
          <button
            class="btn-edit flex-1 px-3 py-2 text-sm border border-primary-600 text-primary-600 rounded hover:bg-primary-50 transition-colors"
            data-id="${categoria.id}"
          >
            Editar
          </button>
          <button
            class="btn-delete flex-1 px-3 py-2 text-sm border border-red-600 text-red-600 rounded hover:bg-red-50 transition-colors ${(categoria.cantidadArticulos || 0) > 0 ? 'opacity-50 cursor-not-allowed' : ''}"
            data-id="${categoria.id}"
            ${(categoria.cantidadArticulos || 0) > 0 ? 'disabled title="No se puede eliminar una categoría con artículos"' : ''}
          >
            Eliminar
          </button>
        </div>
      </div>
    `).join('');

    this.attachListEventListeners();
  }

  private attachListEventListeners(): void {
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
  }

  private openCreateModal(): void {
    const formContent = this.createCategoriaForm();
    const modal = new Modal({
      title: 'Crear Nueva Categoría',
      content: formContent,
      size: 'small'
    });

    const form = formContent.querySelector('#categoria-form') as HTMLFormElement;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleCreateSubmit(form, modal);
    });

    const cancelBtn = formContent.querySelector('.btn-cancel');
    cancelBtn?.addEventListener('click', () => modal.close());

    modal.open();
  }

  private openEditModal(id: number): void {
    const categoria = this.categorias.find(c => c.id === id);
    if (!categoria) return;

    const formContent = this.createCategoriaForm(categoria);
    const modal = new Modal({
      title: `Editar Categoría: ${categoria.denominacion}`,
      content: formContent,
      size: 'small'
    });

    const form = formContent.querySelector('#categoria-form') as HTMLFormElement;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleEditSubmit(id, form, modal);
    });

    const cancelBtn = formContent.querySelector('.btn-cancel');
    cancelBtn?.addEventListener('click', () => modal.close());

    modal.open();
  }

  private createCategoriaForm(categoria?: CategoriaDto): HTMLElement {
    const form = document.createElement('form');
    form.id = 'categoria-form';
    form.className = 'space-y-4';
    form.innerHTML = `
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Nombre de la categoría *
        </label>
        <input
          type="text"
          name="denominacion"
          value="${categoria?.denominacion || ''}"
          required
          minlength="3"
          maxlength="100"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          placeholder="Ej: Bebidas, Postres, Platos principales..."
          autofocus
        />
        <p class="mt-1 text-xs text-gray-500">Mínimo 3 caracteres, máximo 100</p>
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
          ${categoria ? 'Actualizar' : 'Crear'} Categoría
        </button>
      </div>
    `;

    return form;
  }

  private async handleCreateSubmit(form: HTMLFormElement, modal: Modal): Promise<void> {
    const formData = new FormData(form);
    const data: CreateCategoriaRequest = {
      denominacion: formData.get('denominacion') as string
    };

    // Validar nombre único
    const exists = this.categorias.some(c =>
      c.denominacion.toLowerCase() === data.denominacion.toLowerCase()
    );

    if (exists) {
      notificationService.warning('Ya existe una categoría con ese nombre');
      return;
    }

    try {
      await categoriasService.create(data);
      notificationService.success('Categoría creada correctamente');
      modal.close();
      await this.loadData();
    } catch (error) {
      console.error('Error creando categoría:', error);
      notificationService.error('Error al crear la categoría');
    }
  }

  private async handleEditSubmit(id: number, form: HTMLFormElement, modal: Modal): Promise<void> {
    const formData = new FormData(form);
    const data: CreateCategoriaRequest = {
      denominacion: formData.get('denominacion') as string
    };

    // Validar nombre único (excepto la actual)
    const exists = this.categorias.some(c =>
      c.id !== id && c.denominacion.toLowerCase() === data.denominacion.toLowerCase()
    );

    if (exists) {
      notificationService.warning('Ya existe una categoría con ese nombre');
      return;
    }

    try {
      await categoriasService.update(id, data);
      notificationService.success('Categoría actualizada correctamente');
      modal.close();
      await this.loadData();
    } catch (error) {
      console.error('Error actualizando categoría:', error);
      notificationService.error('Error al actualizar la categoría');
    }
  }

  private confirmDelete(id: number): void {
    const categoria = this.categorias.find(c => c.id === id);
    if (!categoria) return;

    if ((categoria.cantidadArticulos || 0) > 0) {
      notificationService.warning('No se puede eliminar una categoría que tiene artículos asignados');
      return;
    }

    const modal = confirmModal({
      title: 'Confirmar eliminación',
      message: `¿Estás seguro de que deseas eliminar la categoría "${categoria.denominacion}"?`,
      confirmText: 'Eliminar',
      cancelText: 'Cancelar',
      onConfirm: async () => {
        try {
          await categoriasService.delete(id);
          notificationService.success('Categoría eliminada correctamente');
          await this.loadData();
        } catch (error) {
          console.error('Error eliminando categoría:', error);
          notificationService.error('Error al eliminar la categoría');
        }
      }
    });

    modal.open();
  }
}
