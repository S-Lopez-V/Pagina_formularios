import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usuarios: Usuario[] = [
    { nombreUsuario: 'admin', password: '12345', rol: 'admin' },
    { nombreUsuario: 'usuario', password: '123456', rol: 'usuario' }
  ];
  
  private usuarioActual: Usuario | null = null;

  constructor(private router: Router) {
    // Cargar usuarios desde localStorage si existen
    const usuariosGuardados = localStorage.getItem('usuarios');
    if (usuariosGuardados) {
      this.usuarios = JSON.parse(usuariosGuardados);
    } else {
      // Guardar usuarios iniciales en localStorage
      this.guardarUsuarios();
    }

    // Cargar sesión actual si existe
    const sesion = localStorage.getItem('sesion');
    if (sesion) {
      this.usuarioActual = JSON.parse(sesion);
    }
  }

  login(nombreUsuario: string, password: string): boolean {
    const usuario = this.usuarios.find(
      u => u.nombreUsuario === nombreUsuario && u.password === password
    );

    if (usuario) {
      this.usuarioActual = { ...usuario };
      localStorage.setItem('sesion', JSON.stringify(this.usuarioActual));
      return true;
    }
    return false;
  }

  logout(): void {
    this.usuarioActual = null;
    localStorage.removeItem('sesion');
    this.router.navigate(['/inicio/login']);
  }

  getUsuarioActual(): Usuario | null {
    return this.usuarioActual;
  }

  isAdmin(): boolean {
    return this.usuarioActual?.rol === 'admin';
  }

  isAuthenticated(): boolean {
    return this.usuarioActual !== null;
  }

  crearUsuario(usuario: Usuario): boolean {
    // Verificar si el usuario ya existe
    if (this.usuarios.some(u => u.nombreUsuario === usuario.nombreUsuario)) {
      return false;
    }

    // Asignar rol de usuario normal si no se especifica
    if (!usuario.rol) {
      usuario.rol = 'usuario';
    }

    this.usuarios.push(usuario);
    this.guardarUsuarios();
    return true;
  }

  private guardarUsuarios(): void {
    localStorage.setItem('usuarios', JSON.stringify(this.usuarios));
  }

  obtenerUsuarios(): Usuario[] {
    return [...this.usuarios];
  }
}

