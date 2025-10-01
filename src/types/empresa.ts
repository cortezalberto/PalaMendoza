export interface CreateEmpresaRequest {
  nombre: string;
  razonSocial: string;
  cuil: number;
}

export interface EmpresaDto {
  id: number;
  nombre: string;
  razonSocial: string;
  cuil: number;
  eliminado: boolean;
}
