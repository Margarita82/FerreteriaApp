// src/app/pages/login/login.page.ts

import { Component, inject, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonicModule,
  ToastController,
  MenuController
} from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LoginPage {
  // Variables enlazadas al formulario
  email: string = '';
  password: string = '';

  // Inyección de dependencias
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastController = inject(ToastController);
  private menu = inject(MenuController);

  // Se ejecuta cada vez que se muestra la página de Login
  // Desactiva el menú lateral para que no aparezca antes de iniciar sesión
  async ionViewWillEnter() {
    await this.menu.enable(false, 'main-menu');
  }

  // Iniciar sesión
  async login() {
    // Validar campos vacíos
    if (!this.email || !this.password) {
      await this.showToast('Por favor, completa todos los campos', 'warning');
      return;
    }

    try {
      // Verifica credenciales
      await this.authService.login(this.email, this.password);

      // Mensaje de éxito
      await this.showToast('¡Inicio de sesión exitoso!', 'success');

      // Redirigir al Dashboard y reemplazar historial
      this.router.navigate(['/dashboard'], { replaceUrl: true });
    } catch (error) {
      console.error('Error en login:', error);
      await this.showToast('Correo o contraseña incorrectos', 'danger');
    }
  }

  // Mostrar mensaje Toast
  async showToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color
    });

    await toast.present();
  }

  // Ir a la página de registro
  goToRegister() {
    this.router.navigate(['/register']);
  }
}