// src/app/pages/login/login.page.ts
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController, MenuController } from '@ionic/angular';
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
  email: string = '';
  password: string = '';

  // Inyectamos las dependencias necesarias
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastController = inject(ToastController);
  private menu = inject(MenuController);

   // Se ejecuta antes de mostrar la página
  ionViewWillEnter() {
    this.menu.enable(false, 'main-menu'); // Oculta/deshabilita el menú
  }
  async login() {
    if (!this.email || !this.password) {
      this.showToast('Por favor, completa todos los campos');
      return;
    }

    try {
      // Llamamos al método login de nuestro servicio
      await this.authService.login(this.email, this.password);
      this.showToast('¡Inicio de sesión exitoso!', 'success');
      // Redirige al dashboard si el login es correcto
      this.router.navigate(['/dashboard'],{replaceUrl: true});
    } catch (error) {
      console.error('Error en login:', error);
      this.showToast('Correo o contraseña incorrectos', 'danger');
    }
  }

  async showToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      color: color
    });
    await toast.present();
  }
  goToRegister() {
  this.router.navigate(['/register']);
}
}