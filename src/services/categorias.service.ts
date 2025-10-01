import { CategoriaDto, CreateCategoriaRequest } from '@/types';
import { MockApiService } from './mock-api';

export class CategoriasService {
  private readonly dataUrl = '/data/categorias.json';

  async getAll(): Promise<CategoriaDto[]> {
    return MockApiService.get<CategoriaDto[]>(this.dataUrl);
  }

  async getById(id: number): Promise<CategoriaDto> {
    const categorias = await this.getAll();
    const categoria = categorias.find(c => c.id === id);
    if (!categoria) {
      throw new Error(`Categoría con ID ${id} no encontrada`);
    }
    return categoria;
  }

  async create(data: CreateCategoriaRequest): Promise<CategoriaDto> {
    return MockApiService.post<CategoriaDto>(this.dataUrl, {
      ...data,
      cantidadArticulos: 0,
      eliminado: false
    });
  }

  async update(id: number, data: CreateCategoriaRequest): Promise<CategoriaDto> {
    return MockApiService.put<CategoriaDto>(`${this.dataUrl}/${id}`, {
      id,
      ...data,
      eliminado: false
    });
  }

  async delete(id: number): Promise<void> {
    return MockApiService.delete(`${this.dataUrl}/${id}`);
  }
}

export const categoriasService = new CategoriasService();
