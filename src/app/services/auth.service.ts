// src/app/services/auth.service.ts
import { Injectable, inject, runInInjectionContext, EnvironmentInjector } from '@angular/core';
import { Auth, user, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = inject(Auth);
  private environmentInjector = inject(EnvironmentInjector); // Inyecta el entorno

  getUserState(): Observable<any> {
    return runInInjectionContext(this.environmentInjector, () => user(this.auth));
  }

  login(email: string, password: string): Promise<any> {
    return runInInjectionContext(this.environmentInjector, () => signInWithEmailAndPassword(this.auth, email, password));
  }

  register(email: string, password: string): Promise<any> {
    return runInInjectionContext(this.environmentInjector, () => createUserWithEmailAndPassword(this.auth, email, password));
  }

  logout(): Promise<any> {
    return runInInjectionContext(this.environmentInjector, () => signOut(this.auth));
  }
}