import { promocionesService, empresasService, sucursalesService } from '@/services';
import { PromocionDto, EmpresaDto, SucursalDto } from '@/types';
import { LoadingComponent } from '@/components/ui/loading';
import { notificationService } from '@/components/ui/notification';
import { DateHelpers } from '@/utils/date-helpers';

export class PromocionesPage {
  private promociones: PromocionDto[] = [];
  private promocionesOriginales: PromocionDto[] = [];
  private empresas: EmpresaDto[] = [];
  private sucursales: SucursalDto[] = [];

  private filtros = {
    empresaId: null as number | null,
    sucursalId: null as number | null,
    estado: 'todas' as 'todas' | 'vigente' | 'vencidas' | 'futuras',
    tipo: null as string | null
  };

  async render(container: HTMLElement): Promise<void> {
    container.innerHTML = `
      <div class="container mx-auto px-4 py-8">
        <!-- Header -->
        <div class="flex justify-between items-center mb-6">
          <h1 class="text-3xl font-bold text-gray-900">🎯 Promociones</h1>
          <button id="ver-vigentes-btn" class="btn-primary">
            Ver Solo Vigentes
          </button>
        </div>

        <!-- Filtros -->
        <div class="bg-white p-6 rounded-lg shadow mb-6">
          <h3 class="text-lg font-semibold mb-4">Filtrar Promociones</h3>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label class="label">Empresa</label>
              <select id="empresa-select" class="input">
                <option value="">Todas las empresas</option>
              </select>
            </div>

            <div>
              <label class="label">Sucursal</label>
              <select id="sucursal-select" class="input">
                <option value="">Todas las sucursales</option>
              </select>
            </div>

            <div>
              <label class="label">Estado</label>
              <select id="estado-select" class="input">
                <option value="todas">Todas</option>
                <option value="vigente">Vigentes</option>
                <option value="vencidas">Vencidas</option>
                <option value="futuras">Futuras</option>
              </select>
            </div>

            <div>
              <label class="label">Tipo</label>
              <select id="tipo-select" class="input">
                <option value="">Todos los tipos</option>
                <option value="PROMOCION1">Promoción Estándar</option>
                <option value="HAPPYHOUR">Happy Hour</option>
                <option value="DESCUENTO">Descuento</option>
              </select>
            </div>
          </div>

          <div class="mt-4 flex gap-2">
            <button id="limpiar-filtros-btn" class="btn-secondary">
              Limpiar Filtros
            </button>
          </div>
        </div>

        <!-- Tabla -->
        <div id="promociones-content" class="bg-white rounded-lg shadow">
          ${LoadingComponent.create().outerHTML}
        </div>
      </div>
    `;

    await this.init(container);
  }

  private async init(container: HTMLElement): Promise<void> {
    try {
      const [promociones, empresas] = await Promise.all([
        promocionesService.getAll(),
        empresasService.getAll()
      ]);

      this.promociones = promociones;
      this.promocionesOriginales = [...promociones];
      this.empresas = empresas;

      this.populateEmpresasSelect(container);
      this.setupEventListeners(container);
      this.renderTable(container);
    } catch (error) {
      console.error('Error inicializando:', error);
      notificationService.error('Error al cargar los datos');
    }
  }

  private populateEmpresasSelect(container: HTMLElement): void {
    const empresaSelect = container.querySelector('#empresa-select') as HTMLSelectElement;
    empresaSelect.innerHTML = '<option value="">Todas las empresas</option>';

    this.empresas.forEach(empresa => {
      const option = document.createElement('option');
      option.value = empresa.id.toString();
      option.textContent = empresa.nombre;
      empresaSelect.appendChild(option);
    });
  }

  private async loadSucursalesByEmpresa(empresaId: number, container: HTMLElement): Promise<void> {
    try {
      this.sucursales = await sucursalesService.getByEmpresa(empresaId);
      this.populateSucursalesSelect(container);
    } catch (error) {
      console.error('Error cargando sucursales:', error);
      notificationService.error('Error al cargar las sucursales');
    }
  }

  private populateSucursalesSelect(container: HTMLElement): void {
    const sucursalSelect = container.querySelector('#sucursal-select') as HTMLSelectElement;
    sucursalSelect.innerHTML = '<option value="">Todas las sucursales</option>';

    this.sucursales.forEach(sucursal => {
      const option = document.createElement('option');
      option.value = sucursal.id.toString();
      option.textContent = sucursal.nombre;
      sucursalSelect.appendChild(option);
    });
  }

  private setupEventListeners(container: HTMLElement): void {
    // Filtro por empresa
    const empresaSelect = container.querySelector('#empresa-select') as HTMLSelectElement;
    empresaSelect.addEventListener('change', async (e) => {
      const empresaId = parseInt((e.target as HTMLSelectElement).value);
      this.filtros.empresaId = empresaId || null;

      if (empresaId) {
        await this.loadSucursalesByEmpresa(empresaId, container);
      } else {
        const sucursalSelect = container.querySelector('#sucursal-select') as HTMLSelectElement;
        sucursalSelect.innerHTML = '<option value="">Todas las sucursales</option>';
        this.filtros.sucursalId = null;
      }

      await this.aplicarFiltros(container);
    });

    // Filtro por sucursal
    const sucursalSelect = container.querySelector('#sucursal-select') as HTMLSelectElement;
    sucursalSelect.addEventListener('change', async (e) => {
      const sucursalId = parseInt((e.target as HTMLSelectElement).value);
      this.filtros.sucursalId = sucursalId || null;
      await this.aplicarFiltros(container);
    });

    // Filtro por estado
    const estadoSelect = container.querySelector('#estado-select') as HTMLSelectElement;
    estadoSelect.addEventListener('change', async (e) => {
      this.filtros.estado = (e.target as HTMLSelectElement).value as any;
      await this.aplicarFiltros(container);
    });

    // Filtro por tipo
    const tipoSelect = container.querySelector('#tipo-select') as HTMLSelectElement;
    tipoSelect.addEventListener('change', async (e) => {
      const tipo = (e.target as HTMLSelectElement).value;
      this.filtros.tipo = tipo || null;
      await this.aplicarFiltros(container);
    });

    // Limpiar filtros
    const limpiarBtn = container.querySelector('#limpiar-filtros-btn') as HTMLButtonElement;
    limpiarBtn?.addEventListener('click', () => this.limpiarFiltros(container));

    // Ver vigentes
    const verVigentesBtn = container.querySelector('#ver-vigentes-btn') as HTMLButtonElement;
    verVigentesBtn?.addEventListener('click', async () => {
      this.promociones = await promocionesService.getVigentes();
      this.renderTable(container);
      notificationService.success('Mostrando solo promociones vigentes');
    });
  }

  private async aplicarFiltros(container: HTMLElement): Promise<void> {
    try {
      let promocionesFiltradas: PromocionDto[];

      if (this.filtros.sucursalId) {
        promocionesFiltradas = await promocionesService.getBySucursal(this.filtros.sucursalId);
      } else if (this.filtros.empresaId) {
        promocionesFiltradas = await promocionesService.getByEmpresa(this.filtros.empresaId);
      } else {
        promocionesFiltradas = [...this.promocionesOriginales];
      }

      if (this.filtros.tipo) {
        promocionesFiltradas = promocionesFiltradas.filter(p => p.tipoPromocion === this.filtros.tipo);
      }

      if (this.filtros.estado !== 'todas') {
        promocionesFiltradas = promocionesService.filterByEstado(promocionesFiltradas, this.filtros.estado);
      }

      this.promociones = promocionesFiltradas;
      this.renderTable(container);
    } catch (error) {
      console.error('Error aplicando filtros:', error);
      notificationService.error('Error al aplicar filtros');
    }
  }

  private limpiarFiltros(container: HTMLElement): void {
    this.filtros = {
      empresaId: null,
      sucursalId: null,
      estado: 'todas',
      tipo: null
    };

    (container.querySelector('#empresa-select') as HTMLSelectElement).value = '';
    (container.querySelector('#sucursal-select') as HTMLSelectElement).value = '';
    (container.querySelector('#estado-select') as HTMLSelectElement).value = 'todas';
    (container.querySelector('#tipo-select') as HTMLSelectElement).value = '';

    this.promociones = [...this.promocionesOriginales];
    this.renderTable(container);
    notificationService.info('Filtros limpiados');
  }

  private renderTable(container: HTMLElement): void {
    const content = container.querySelector('#promociones-content');
    if (!content) return;

    if (this.promociones.length === 0) {
      content.innerHTML = `
        <div class="p-8 text-center">
          <p class="text-gray-500">No hay promociones para mostrar</p>
        </div>
      `;
      return;
    }

    content.innerHTML = `
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Promoción</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Empresa / Sucursal</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vigencia</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Precios</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            ${this.promociones.map(promocion => this.renderRow(promocion)).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  private renderRow(promocion: PromocionDto): string {
    const estadoBadge = DateHelpers.getEstadoBadge(promocion.fechaDesde, promocion.fechaHasta);
    const tipoBadge = this.getTipoBadge(promocion.tipoPromocion);

    return `
      <tr class="hover:bg-gray-50">
        <td class="px-6 py-4">
          <div class="text-sm font-medium text-gray-900">${promocion.nombre}</div>
          <div class="text-sm text-gray-500">${promocion.denominacion}</div>
          <div class="mt-1">${tipoBadge}</div>
        </td>
        <td class="px-6 py-4">
          <div class="text-sm text-gray-900">${promocion.empresa}</div>
          <div class="text-sm text-gray-500">${promocion.sucursal}</div>
        </td>
        <td class="px-6 py-4">
          <div class="text-sm text-gray-900">${DateHelpers.formatDate(promocion.fechaDesde)} - ${DateHelpers.formatDate(promocion.fechaHasta)}</div>
          <div class="text-sm text-gray-500">${promocion.horaDesde} - ${promocion.horaHasta}</div>
        </td>
        <td class="px-6 py-4">
          <div class="text-sm text-gray-500">Descuento: $${promocion.precioDescuento}</div>
          <div class="text-sm font-medium text-green-600">Final: $${promocion.precioPromocional}</div>
        </td>
        <td class="px-6 py-4">
          ${estadoBadge}
        </td>
      </tr>
    `;
  }

  private getTipoBadge(tipo: string): string {
    const colores = {
      'PROMOCION1': 'bg-purple-100 text-purple-800',
      'HAPPYHOUR': 'bg-orange-100 text-orange-800',
      'DESCUENTO': 'bg-yellow-100 text-yellow-800'
    };

    const color = colores[tipo as keyof typeof colores] || 'bg-gray-100 text-gray-800';
    return `<span class="inline-flex px-2 py-1 text-xs font-medium rounded-full ${color}">${tipo}</span>`;
  }
}
