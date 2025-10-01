import { ClienteDto, CreateClienteRequest } from '@/types';
import { MockApiService } from './mock-api';

export class ClientesService {
  private readonly dataUrl = '/data/clientes.json';

  async getAll(): Promise<ClienteDto[]> {
    return MockApiService.get<ClienteDto[]>(this.dataUrl);
  }

  async getById(id: number): Promise<ClienteDto> {
    const clientes = await this.getAll();
    const cliente = clientes.find(c => c.id === id);
    if (!cliente) {
      throw new Error(`Cliente con ID ${id} no encontrado`);
    }
    return cliente;
  }

  async create(data: CreateClienteRequest): Promise<ClienteDto> {
    return MockApiService.post<ClienteDto>(this.dataUrl, {
      ...data,
      fechaRegistro: new Date().toISOString().split('T')[0],
      totalPedidos: 0,
      eliminado: false
    });
  }

  async update(id: number, data: CreateClienteRequest): Promise<ClienteDto> {
    const cliente = await this.getById(id);
    return MockApiService.put<ClienteDto>(`${this.dataUrl}/${id}`, {
      ...cliente,
      ...data
    });
  }

  async delete(id: number): Promise<void> {
    return MockApiService.delete(`${this.dataUrl}/${id}`);
  }

  async searchByName(nombre: string): Promise<ClienteDto[]> {
    const clientes = await this.getAll();
    return clientes.filter(c =>
      c.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
  }

  async searchByEmail(email: string): Promise<ClienteDto[]> {
    const clientes = await this.getAll();
    return clientes.filter(c =>
      c.email.toLowerCase().includes(email.toLowerCase())
    );
  }
}

export const clientesService = new ClientesService();
