import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage)
  },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.page').then(m => m.DashboardPage)
  },

  {
    path: 'inventario',
    loadComponent: () =>
      import('./pages/inventario/inventario.page').then(m => m.InventarioPage)
  },

  {
    path: 'ventas',
    loadComponent: () =>
      import('./pages/ventas/ventas.page').then(m => m.VentasPage)
  },

  {
    path: 'reportes',
    loadComponent: () =>
      import('./pages/reportes/reportes.page').then(m => m.ReportesPage)
  },

  {
    path: 'clientes',
    loadComponent: () =>
      import('./pages/clientes/clientes.page').then(m => m.ClientesPage)
  }
];