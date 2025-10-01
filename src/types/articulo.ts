export interface ArticuloDto {
  id: number;
  denominacion: string;
  precioVenta: number;
  precioCompra: number;
  stockActual: number;
  stockMinimo: number;
  stockMaximo: number;
  unidadMedida: string;
  categoria?: string;
  categoriaId?: number;
  eliminado: boolean;
}

export interface CreateArticuloRequest {
  denominacion: string;
  precioVenta: number;
  precioCompra: number;
  stockActual: number;
  stockMinimo: number;
  stockMaximo: number;
  unidadMedida: string;
  categoriaId?: number;
}
