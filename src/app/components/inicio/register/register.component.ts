import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { Usuario } from '../../../models/usuario';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  register!: FormGroup;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';
  isInDashboard: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.register = this.fb.group({
      usuario: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(4)]],
      confirmPassword: ['', Validators.required]
    }, {validator: this.checkPassword});
  }
  
  ngOnInit(): void {
    // Verificar si estamos en el dashboard (solo admin puede crear usuarios)
    this.isInDashboard = this.router.url.includes('/dashboard');
    
    if (this.isInDashboard) {
      // Verificar que sea admin
      if (!this.authService.isAdmin()) {
        this.router.navigate(['/dashboard']);
      }
    }
  }
  
  togglePasswordVisibility(field: string): void {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else if (field === 'confirmPassword') {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }
  
  registrarUsuario(): void {
    if (this.register.valid) {
      const nuevoUsuario: Usuario = {
        nombreUsuario: this.register.value.usuario,
        password: this.register.value.password,
        rol: 'usuario' // Los usuarios creados por admin siempre serán usuarios normales
      };

      if (this.authService.crearUsuario(nuevoUsuario)) {
        this.successMessage = 'Usuario creado exitosamente';
        this.errorMessage = '';
        this.register.reset();
        // Limpiar mensajes después de 3 segundos
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      } else {
        this.errorMessage = 'El usuario ya existe';
        this.successMessage = '';
      }
    }
  }
  
  checkPassword(group: FormGroup): any {
    const pass = group.controls['password']?.value;
    const confirmPass = group.controls['confirmPassword']?.value;
    return pass === confirmPass ? null : { notSame: true };
  }

}
