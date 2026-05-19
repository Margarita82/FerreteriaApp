export interface Producto {
  id?: string;
  nombre: string;
  sku: string;
  precio: number;
  stock: number;
  categoria: string;
  imagenUrl?: string;
}