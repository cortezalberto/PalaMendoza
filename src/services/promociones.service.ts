import { PromocionDto, CreatePromocionRequest } from '@/types';
import { MockApiService } from './mock-api';
import { sucursalesService } from './sucursales.service';

export class PromocionesService {
  private readonly dataUrl = '/data/promociones.json';

  async getAll(): Promise<PromocionDto[]> {
    return MockApiService.get<PromocionDto[]>(this.dataUrl);
  }

  async getById(id: number): Promise<PromocionDto> {
    const promociones = await this.getAll();
    const promocion = promociones.find(p => p.id === id);
    if (!promocion) {
      throw new Error(`Promoción con ID ${id} no encontrada`);
    }
    return promocion;
  }

  async create(data: CreatePromocionRequest): Promise<PromocionDto> {
    // Obtener datos de la sucursal para completar el DTO
    const sucursal = await sucursalesService.getById(data.sucursalId);

    return MockApiService.post<PromocionDto>(this.dataUrl, {
      ...data,
      sucursal: sucursal.nombre,
      empresaId: sucursal.empresaId,
      empresa: sucursal.empresa,
      articulos: [],
      imagenes: [],
      eliminado: false,
      vigente: this.isVigente(data.fechaDesde, data.fechaHasta)
    });
  }

  async update(id: number, data: CreatePromocionRequest): Promise<PromocionDto> {
    const sucursal = await sucursalesService.getById(data.sucursalId);

    return MockApiService.put<PromocionDto>(`${this.dataUrl}/${id}`, {
      id,
      ...data,
      sucursal: sucursal.nombre,
      empresaId: sucursal.empresaId,
      empresa: sucursal.empresa,
      articulos: [],
      imagenes: [],
      eliminado: false,
      vigente: this.isVigente(data.fechaDesde, data.fechaHasta)
    });
  }

  async delete(id: number): Promise<void> {
    return MockApiService.delete(`${this.dataUrl}/${id}`);
  }

  async searchByName(nombre: string): Promise<PromocionDto[]> {
    const promociones = await this.getAll();
    return promociones.filter(p =>
      p.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
  }

  async getBySucursal(sucursalId: number): Promise<PromocionDto[]> {
    const promociones = await this.getAll();
    return promociones.filter(p => p.sucursalId === sucursalId);
  }

  async getByTipo(tipo: string): Promise<PromocionDto[]> {
    const promociones = await this.getAll();
    return promociones.filter(p => p.tipoPromocion === tipo);
  }

  async getVigentes(): Promise<PromocionDto[]> {
    const promociones = await this.getAll();
    return promociones.filter(p => p.vigente);
  }

  async getByEmpresa(empresaId: number): Promise<PromocionDto[]> {
    try {
      const sucursales = await sucursalesService.getByEmpresa(empresaId);
      const promociones: PromocionDto[] = [];

      for (const sucursal of sucursales) {
        const promocionesSucursal = await this.getBySucursal(sucursal.id);
        promociones.push(...promocionesSucursal);
      }

      return promociones;
    } catch (error) {
      console.error('Error obteniendo promociones por empresa:', error);
      return [];
    }
  }

  filterByEstado(promociones: PromocionDto[], estado: 'vigente' | 'vencidas' | 'futuras'): PromocionDto[] {
    const ahora = new Date();

    return promociones.filter(promocion => {
      const fechaDesde = new Date(promocion.fechaDesde);
      const fechaHasta = new Date(promocion.fechaHasta);

      switch (estado) {
        case 'vigente':
          return ahora >= fechaDesde && ahora <= fechaHasta;
        case 'vencidas':
          return ahora > fechaHasta;
        case 'futuras':
          return ahora < fechaDesde;
        default:
          return true;
      }
    });
  }

  private isVigente(fechaDesde: string, fechaHasta: string): boolean {
    const ahora = new Date();
    const desde = new Date(fechaDesde);
    const hasta = new Date(fechaHasta);
    return ahora >= desde && ahora <= hasta;
  }
}

export const promocionesService = new PromocionesService();
