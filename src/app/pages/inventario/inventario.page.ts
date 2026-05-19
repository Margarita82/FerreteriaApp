import { Component, OnInit, inject, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-inventario',
  templateUrl: './inventario.page.html',
  styleUrls: ['./inventario.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class InventarioPage implements OnInit {
  private productoSrv = inject(ProductoService);
  private toastCtrl = inject(ToastController);
  private router = inject(Router);
  productos: Producto[] = [];
  totalStock = 0;
  sinStock = 0;
  stockBajo = 0;

  ngOnInit() {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productoSrv.getProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.calcularResumen();
      },
      error: (err) => console.error(err)
    });
  }

  calcularResumen() {
    this.totalStock = this.productos.reduce((acc, p) => acc + p.stock, 0);
    this.sinStock = this.productos.filter(p => p.stock === 0).length;
    this.stockBajo = this.productos.filter(p => p.stock > 0 && p.stock < 5).length;
  }

  abrirModalProducto() {
    // Aquí luego agregarás un formulario modal
    this.mostrarToast('Próximamente: agregar producto', 'warning');
  }

  editarProducto(producto: Producto) {
    this.mostrarToast('Próximamente: editar producto', 'warning');
  }

  async eliminarProducto(id: string) {
    await this.productoSrv.deleteProducto(id);
    this.mostrarToast('Producto eliminado', 'success');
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