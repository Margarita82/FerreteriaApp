// src/app/services/venta.service.ts
import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, query, orderBy, where } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Venta } from '../models/venta.model';

@Injectable({ providedIn: 'root' })
export class VentaService {
  private firestore = inject(Firestore);
  private ventasCollection = collection(this.firestore, 'ventas');

  // Registrar una nueva venta
  registrarVenta(venta: Venta) {
    return addDoc(this.ventasCollection, venta);
  }

  // Obtener todas las ventas, ordenadas por fecha
  getVentas(): Observable<Venta[]> {
    const q = query(this.ventasCollection, orderBy('fecha', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Venta[]>;
  }

  // Filtrar ventas por rango de fechas
  getVentasPorFecha(fechaInicio: Date, fechaFin: Date): Observable<Venta[]> {
    const q = query(
      this.ventasCollection,
      where('fecha', '>=', fechaInicio),
      where('fecha', '<=', fechaFin)
    );
    return collectionData(q, { idField: 'id' }) as Observable<Venta[]>;
  }
}