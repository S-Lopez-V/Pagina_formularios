import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { Usuario } from '../../../models/usuario';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  usuarioActual: Usuario | null = null;

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
    this.usuarioActual = this.authService.getUsuarioActual();
  }

  logout(): void {
    this.authService.logout();
  }

}
