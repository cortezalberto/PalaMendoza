export interface CreateClienteRequest {
  nombre: string;
  email: string;
  telefono: string;
  domicilio?: string;
}

export interface ClienteDto {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
  domicilio?: string;
  fechaRegistro: string;
  totalPedidos?: number;
  eliminado: boolean;
}
