export interface DomicilioDto {
  id: number;
  calle: string;
  numero: number;
  cp: number;
  localidad: string;
  provincia: string;
  pais: string;
}

export interface SucursalDto {
  id: number;
  nombre: string;
  horarioApertura: string;
  horarioCierre: string;
  eliminado: boolean;
  empresaId: number;
  empresa: string;
  domicilio: DomicilioDto;
  cantidadCategorias: number;
  cantidadPromociones: number;
  abierta: boolean;
}
