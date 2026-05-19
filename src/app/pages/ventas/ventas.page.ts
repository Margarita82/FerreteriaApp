import { Component, OnInit, inject, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { VentaService } from '../../services/venta.service';
import { AuthService } from '../../services/auth.service';
import { Producto } from '../../models/producto.model';
import { DetalleVenta, Venta } from '../../models/venta.model';

@Component({
  selector: 'app-ventas',
  templateUrl: './ventas.page.html',
  styleUrls: ['./ventas.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],   // ← Importante
  schemas: [CUSTOM_ELEMENTS_SCHEMA]                    // ← Importante
})
export class VentasPage implements OnInit {
  private productoSrv = inject(ProductoService);
  private ventaSrv = inject(VentaService);
  private authSrv = inject(AuthService);
  private toastCtrl = inject(ToastController);
  private router = inject(Router);   // ← Necesario para volver()

  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  terminoBusqueda = '';
  carrito: DetalleVenta[] = [];
  totalVenta = 0;

  ngOnInit() {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productoSrv.getProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.buscarProductos();
      },
      error: (err) => console.error(err)
    });
  }

  buscarProductos() {
    const term = this.terminoBusqueda.toLowerCase();
    if (!term) {
      this.productosFiltrados = [...this.productos];
    } else {
      this.productosFiltrados = this.productos.filter(p =>
        p.nombre.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term)
      );
    }
  }

  agregarAlCarrito(producto: Producto) {
    if (producto.stock === 0) return;
    const existente = this.carrito.find(item => item.productoId === producto.id);
    if (existente) {
      existente.cantidad++;
      existente.subtotal = existente.cantidad * existente.precioUnitario;
    } else {
      this.carrito.push({
        productoId: producto.id!,
        nombreProducto: producto.nombre,
        cantidad: 1,
        precioUnitario: producto.precio,
        subtotal: producto.precio
      });
    }
    this.calcularTotal();
  }

  eliminarDelCarrito(index: number) {
    this.carrito.splice(index, 1);
    this.calcularTotal();
  }

  calcularTotal() {
    this.totalVenta = this.carrito.reduce((acc, item) => acc + item.subtotal, 0);
  }

  async confirmarVenta() {
    if (this.carrito.length === 0) return;
    const user = await this.authSrv.getUserState().toPromise();
    if (!user) return;

    for (const item of this.carrito) {
      const producto = this.productos.find(p => p.id === item.productoId);
      if (producto) {
        const nuevoStock = producto.stock - item.cantidad;
        await this.productoSrv.updateStock(item.productoId, nuevoStock);
      }
    }

    const nuevaVenta: Venta = {
      fecha: new Date(),
      cliente: 'Cliente general',
      items: [...this.carrito],
      total: this.totalVenta,
      usuarioId: user.uid
    };
    await this.ventaSrv.registrarVenta(nuevaVenta);
    this.mostrarToast('¡Venta registrada!', 'success');

    this.carrito = [];
    this.totalVenta = 0;
    this.cargarProductos();
  }

  async mostrarToast(msg: string, color = 'primary') {
    const toast = await this.toastCtrl.create({ message: msg, duration: 2000, color });
    toast.present();
  }

  volver() {
    this.router.navigate(['/dashboard']);
  }
}