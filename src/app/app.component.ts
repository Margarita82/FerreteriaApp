import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  // IMPORTANTE: agregar RouterModule
  imports: [IonicModule, CommonModule, RouterModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppComponent {
  mostrarMenu = false;

  private router = inject(Router);

  constructor() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        const url = this.router.url;

        // Mostrar el menú solo en las páginas internas del sistema
        this.mostrarMenu =
          url.startsWith('/dashboard') ||
          url.startsWith('/inventario') ||
          url.startsWith('/ventas') ||
          url.startsWith('/reportes') ||
          url.startsWith('/clientes');
      });
  }
}