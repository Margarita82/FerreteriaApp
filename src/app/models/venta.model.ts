export interface DetalleVenta {
  productoId: string;
  nombreProducto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Venta {
  id?: string;
  fecha: Date;
  cliente?: string;
  items: DetalleVenta[];
  total: number;
  usuarioId: string;
}