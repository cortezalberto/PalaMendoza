import { ArticuloDto, CreateArticuloRequest } from '@/types';
import { MockApiService } from './mock-api';

export class ArticulosService {
  private readonly dataUrl = '/data/articulos.json';

  async getAll(): Promise<ArticuloDto[]> {
    return MockApiService.get<ArticuloDto[]>(this.dataUrl);
  }

  async getById(id: number): Promise<ArticuloDto> {
    const articulos = await this.getAll();
    const articulo = articulos.find(a => a.id === id);
    if (!articulo) {
      throw new Error(`Artículo con ID ${id} no encontrado`);
    }
    return articulo;
  }

  async create(data: CreateArticuloRequest): Promise<ArticuloDto> {
    return MockApiService.post<ArticuloDto>(this.dataUrl, {
      ...data,
      eliminado: false
    });
  }

  async update(id: number, data: CreateArticuloRequest): Promise<ArticuloDto> {
    return MockApiService.put<ArticuloDto>(`${this.dataUrl}/${id}`, {
      id,
      ...data,
      eliminado: false
    });
  }

  async delete(id: number): Promise<void> {
    return MockApiService.delete(`${this.dataUrl}/${id}`);
  }

  async searchByName(nombre: string): Promise<ArticuloDto[]> {
    const articulos = await this.getAll();
    return articulos.filter(a =>
      a.denominacion.toLowerCase().includes(nombre.toLowerCase())
    );
  }
}

export const articulosService = new ArticulosService();
