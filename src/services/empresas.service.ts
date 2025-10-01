import { EmpresaDto, CreateEmpresaRequest } from '@/types';
import { MockApiService } from './mock-api';

export class EmpresasService {
  private readonly dataUrl = '/data/empresas.json';

  async getAll(): Promise<EmpresaDto[]> {
    return MockApiService.get<EmpresaDto[]>(this.dataUrl);
  }

  async getById(id: number): Promise<EmpresaDto> {
    const empresas = await this.getAll();
    const empresa = empresas.find(e => e.id === id);
    if (!empresa) {
      throw new Error(`Empresa con ID ${id} no encontrada`);
    }
    return empresa;
  }

  async create(data: CreateEmpresaRequest): Promise<EmpresaDto> {
    return MockApiService.post<EmpresaDto>(this.dataUrl, {
      ...data,
      eliminado: false
    });
  }

  async update(id: number, data: CreateEmpresaRequest): Promise<EmpresaDto> {
    return MockApiService.put<EmpresaDto>(`${this.dataUrl}/${id}`, {
      id,
      ...data,
      eliminado: false
    });
  }

  async delete(id: number): Promise<void> {
    return MockApiService.delete(`${this.dataUrl}/${id}`);
  }

  async searchByName(nombre: string): Promise<EmpresaDto[]> {
    const empresas = await this.getAll();
    return empresas.filter(e =>
      e.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
  }
}

export const empresasService = new EmpresasService();
