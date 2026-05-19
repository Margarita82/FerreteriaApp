// src/app/services/producto.service.ts
import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private firestore = inject(Firestore);
  private productosCollection = collection(this.firestore, 'productos');

  // Obtener lista en tiempo real
  getProductos(): Observable<Producto[]> {
    return collectionData(this.productosCollection, { idField: 'id' }) as Observable<Producto[]>;
  }

  // Añadir un nuevo producto
  addProducto(producto: Producto) {
    return addDoc(this.productosCollection, producto);
  }

  // Actualizar un producto existente
  updateProducto(id: string, data: Partial<Producto>) {
    const docRef = doc(this.firestore, `productos/${id}`);
    return updateDoc(docRef, data);
  }

  // Eliminar un producto
  deleteProducto(id: string) {
    const docRef = doc(this.firestore, `productos/${id}`);
    return deleteDoc(docRef);
  }

  // Lógica para actualizar el stock después de una venta
  async updateStock(productoId: string, nuevaCantidad: number) {
    const docRef = doc(this.firestore, `productos/${productoId}`);
    return updateDoc(docRef, { stock: nuevaCantidad });
  }
}