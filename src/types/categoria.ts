export interface CreateCategoriaRequest {
  denominacion: string;
}

export interface CategoriaDto {
  id: number;
  denominacion: string;
  cantidadArticulos?: number;
  eliminado: boolean;
}
