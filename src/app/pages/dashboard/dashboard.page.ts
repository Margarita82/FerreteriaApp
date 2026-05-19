import { Component, inject, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, MenuController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DashboardPage {
  private router = inject(Router);
  private authService = inject(AuthService);
  private menu = inject(MenuController);

  // Se ejecuta cada vez que entras al Dashboard
  async ionViewWillEnter() {
    await this.menu.enable(true, 'main-menu');
    await this.menu.open('main-menu'); // Fuerza a mostrarlo
  }

  irAInventario() {
    this.router.navigate(['/inventario']);
  }

  irAVentas() {
    this.router.navigate(['/ventas']);
  }

  irAReportes() {
    this.router.navigate(['/reportes']);
  }

  irAClientes() {
    this.router.navigate(['/clientes']);
  }

  async logout() {
    await this.authService.logout();
    await this.menu.enable(false, 'main-menu');
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}