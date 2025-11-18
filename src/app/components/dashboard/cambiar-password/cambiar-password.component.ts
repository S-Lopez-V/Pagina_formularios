import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cambiar-password',
  templateUrl: './cambiar-password.component.html',
  styleUrls: ['./cambiar-password.component.css']
})
export class CambiarPasswordComponent implements OnInit {

  // Campos del formulario - Solo 3 campos
  usuario: string = '';
  currentPassword: string = '';
  newPassword: string = '';

  // Visibilidad de contraseñas
  showCurrentPassword: boolean = false;
  showNewPassword: boolean = false;

  // Estado de validación
  showSuccessMessage: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

  togglePasswordVisibility(field: string): void {
    switch(field) {
      case 'current':
        this.showCurrentPassword = !this.showCurrentPassword;
        break;
      case 'new':
        this.showNewPassword = !this.showNewPassword;
        break;
    }
  }

  canUpdatePassword(): boolean {
    return this.usuario.length > 0 && 
           this.currentPassword.length > 0 && 
           this.newPassword.length > 0;
  }

  actualizarContrasena(): void {
    if (!this.canUpdatePassword()) {
      alert('Por favor complete todos los campos requeridos.');
      return;
    }

    // Simular actualización de contraseña
    const passwordData = {
      usuario: this.usuario,
      currentPassword: this.currentPassword,
      newPassword: this.newPassword,
      timestamp: new Date().toISOString()
    };

    console.log('Contraseña actualizada:', passwordData);
    
    // Mostrar mensaje de éxito
    this.showSuccessMessage = true;
    
    // Limpiar formulario después de 3 segundos
    setTimeout(() => {
      this.limpiarFormulario();
      this.showSuccessMessage = false;
    }, 3000);
  }

  limpiarFormulario(): void {
    this.usuario = '';
    this.currentPassword = '';
    this.newPassword = '';
    this.showCurrentPassword = false;
    this.showNewPassword = false;
  }

  cancelarCambio(): void {
    if (confirm('¿Está seguro de que desea cancelar? Se perderán todos los cambios.')) {
      this.limpiarFormulario();
    }
  }
}