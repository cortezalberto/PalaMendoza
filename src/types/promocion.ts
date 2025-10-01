export type TipoPromocion = 'PROMOCION1' | 'HAPPYHOUR' | 'DESCUENTO';

export interface CreatePromocionRequest {
  nombre: string;
  denominacion: string;
  fechaDesde: string;
  fechaHasta: string;
  horaDesde: string;
  horaHasta: string;
  precioDescuento: number;
  precioPromocional: number;
  tipoPromocion: TipoPromocion;
  sucursalId: number;
  articuloIds?: number[];
  imagenIds?: number[];
}

export interface ArticuloSimpleDto {
  id: number;
  nombre: string;
  precioVenta: number;
}

export interface ImagenDto {
  id: number;
  nombre: string;
  denominacion: string;
}

export interface PromocionDto {
  id: number;
  nombre: string;
  denominacion: string;
  fechaDesde: string;
  fechaHasta: string;
  horaDesde: string;
  horaHasta: string;
  precioDescuento: number;
  precioPromocional: number;
  tipoPromocion: TipoPromocion;
  eliminado: boolean;
  sucursalId: number;
  sucursal: string;
  empresaId: number;
  empresa: string;
  articulos: ArticuloSimpleDto[];
  imagenes: ImagenDto[];
  vigente: boolean;
}
