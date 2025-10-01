import { SucursalDto } from '@/types';
import { MockApiService } from './mock-api';

export class SucursalesService {
  private readonly dataUrl = '/data/sucursales.json';

  async getAll(): Promise<SucursalDto[]> {
    return MockApiService.get<SucursalDto[]>(this.dataUrl);
  }

  async getById(id: number): Promise<SucursalDto> {
    const sucursales = await this.getAll();
    const sucursal = sucursales.find(s => s.id === id);
    if (!sucursal) {
      throw new Error(`Sucursal con ID ${id} no encontrada`);
    }
    return sucursal;
  }

  async getAbiertas(): Promise<SucursalDto[]> {
    const sucursales = await this.getAll();
    const ahora = new Date();
    const horaActual = `${ahora.getHours().toString().padStart(2, '0')}:${ahora.getMinutes().toString().padStart(2, '0')}`;

    return sucursales.filter(s => {
      return horaActual >= s.horarioApertura && horaActual <= s.horarioCierre;
    });
  }

  async searchByName(nombre: string): Promise<SucursalDto[]> {
    const sucursales = await this.getAll();
    return sucursales.filter(s =>
      s.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
  }

  async getByEmpresa(empresaId: number): Promise<SucursalDto[]> {
    const sucursales = await this.getAll();
    return sucursales.filter(s => s.empresaId === empresaId);
  }
}

export const sucursalesService = new SucursalesService();
